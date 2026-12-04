type ContactConfig = {
  origin: string;
  turnstileSecret: string;
  supabaseUrl: string;
  supabaseServiceKey: string;
  resendKey: string;
  sender: string;
};

const recipient = 'support@baworkxp.com';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const emailAddress = /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/;

export function createContactHandler(config: ContactConfig, request = fetch) {
  return async (req: Request) => {
    const headers = {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': config.origin,
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Cache-Control': 'no-store',
      Vary: 'Origin',
    };
    const reply = (status: number, success = false) => Response.json({ success }, { status, headers });

    if (!config.origin || req.headers.get('Origin') !== config.origin) return reply(403);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (req.method !== 'POST') return reply(405);
    if (!config.turnstileSecret || !config.supabaseUrl || !config.supabaseServiceKey || !config.resendKey || !config.sender) return reply(503);
    if (!req.headers.get('Content-Type')?.startsWith('application/json')) return reply(415);

    try {
      const reader = req.body?.getReader();
      if (!reader) return reply(400);
      const decoder = new TextDecoder();
      let body = '';
      let size = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 24_000) {
          await reader.cancel();
          return reply(413);
        }
        body += decoder.decode(value, { stream: true });
      }
      const fields = JSON.parse(body + decoder.decode());
      const field = (name: string) => typeof fields?.[name] === 'string' ? fields[name].trim() as string : '';
      const id = field('id');
      const name = field('name');
      const email = field('email');
      const subject = field('subject');
      const message = field('message');
      const token = field('token');
      if (!uuid.test(id) || !name || name.length > 120 || email.length > 254 || !emailAddress.test(email)
        || !subject || subject.length > 150 || /[\r\n]/.test(subject) || !message || message.length > 4000
        || !token || token.length > 2048) return reply(400);

      const verification = await request('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST', body: new URLSearchParams({ secret: config.turnstileSecret, response: token }),
        signal: AbortSignal.timeout(8000),
      });
      if (!verification.ok) return reply(503);
      const challenge = await verification.json();
      if (challenge.success !== true || challenge.action !== 'website_contact'
        || challenge.hostname !== new URL(config.origin).hostname) return reply(403);

      // The existing BA WorkXP inbound handler can match the email to this case by its unique subject.
      const reference = `Website contact ${id.toLowerCase()}`;
      const dbHeaders = {
        apikey: config.supabaseServiceKey,
        Authorization: `Bearer ${config.supabaseServiceKey}`,
      };
      const record = { id: id.toLowerCase(), name, email, subject: reference, message: `Subject: ${subject}\n\n${message}` };
      const response = await request(`${config.supabaseUrl}/rest/v1/contact_submissions?on_conflict=id`, {
        method: 'POST', headers: { ...dbHeaders, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=representation' },
        body: JSON.stringify({ ...record, source: 'form', status: 'new' }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) return reply(503);
      const [inserted] = await response.json();
      if (!inserted) {
        const existing = await request(`${config.supabaseUrl}/rest/v1/contact_submissions?id=eq.${record.id}&select=name,email,subject,message`, {
          headers: dbHeaders, signal: AbortSignal.timeout(8000),
        });
        if (!existing.ok) return reply(503);
        const [entry] = await existing.json();
        if (!entry || entry.name !== name || entry.email !== email || entry.subject !== reference || entry.message !== record.message) return reply(409);
      }

      const delivery = await request('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${config.resendKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': `website-contact/${record.id}` },
        body: JSON.stringify({
          from: config.sender, to: [recipient], reply_to: email,
          subject: `Re: ${reference}`, text: `From: ${name} <${email}>\n${record.message}`,
        }),
        signal: AbortSignal.timeout(8000),
      });
      return delivery.ok ? reply(200, true) : reply(502);
    } catch (error) {
      return reply(error instanceof SyntaxError ? 400 : 503);
    }
  };
}
