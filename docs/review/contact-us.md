# Contact Us review

The general contact form lives at /contact-us. Business, professional training and careers remain separate. The website uses a dedicated Supabase edge function for this form, independent of GoHighLevel.

## Configuration for an approved deployment

Deploy the website-contact function to the BA WorkXP Supabase project, which already has the contact_submissions table and admin case trigger. The function saves the contact there before requesting email delivery to support@baworkxp.com. A matching reference in the email subject lets the existing inbound handler associate the email with the same case. The visitor's address remains the case email and the email Reply-To.

Set WEBSITE_CONTACT_ORIGIN to the exact trusted website origin and WEBSITE_CONTACT_TURNSTILE_SECRET to the server-side Turnstile secret. Set WEBSITE_CONTACT_FROM to a dedicated verified Resend sending address distinct from support@baworkxp.com and from addresses of ordinary contact submissions. RESEND_API_KEY, SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY remain server-side. The website build uses only VITE_WEBSITE_CONTACT_ENDPOINT and VITE_WEBSITE_CONTACT_TURNSTILE_SITE_KEY. Neither is a secret. Without both website values, the page offers direct email to admin@techascendconsulting.com and sends no form data.

Confirm the form data and spam protection are covered by the approved privacy notice. Before enabling live submissions, verify one real delivery in an approved environment, confirm the inbound mail attaches to the original case, and check that admin replies use the visitor's email. The local test uses simulated Turnstile, Supabase and Resend responses. It does not send email or create a production case.

[Turnstile setup](https://developers.cloudflare.com/turnstile/get-started/)
