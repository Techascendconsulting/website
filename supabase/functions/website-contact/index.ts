import { createContactHandler } from './handler.ts';

const env = (key: string) => Deno.env.get(key) ?? '';

Deno.serve(createContactHandler({
  origin: env('WEBSITE_CONTACT_ORIGIN'),
  turnstileSecret: env('WEBSITE_CONTACT_TURNSTILE_SECRET'),
  supabaseUrl: env('SUPABASE_URL'),
  supabaseServiceKey: env('SUPABASE_SERVICE_ROLE_KEY'),
  resendKey: env('RESEND_API_KEY'),
  sender: env('WEBSITE_CONTACT_FROM'),
}));
