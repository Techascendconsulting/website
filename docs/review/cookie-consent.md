# Cookie consent, technology inventory and verification

**Reviewed 4 December 2026.** The corporate site currently has no approved optional technologies. The integration registry is empty, so the banner is hidden, the preferences panel explains the current state, and the system does not write a preference record. Privacy Policy, Cookie Policy, Terms and Conditions and Cookie Preferences are individual controls in the global footer.

## What the audit found

The repository was checked for external scripts, iframes, pixels, browser storage and provider gates. A clean Chrome mobile session checked the temporary Hostinger home, cookie policy, reviews, general contact, professional registration, business enquiries and professional development. All seven loaded with HTTP 200 and no failed resource requests. No cookies, local or session storage entries, IndexedDB databases, embeds or cross-origin requests were observed. Hostinger supplied the public response and root-path app assets. The hPanel private configuration and other potential environment-specific settings were not independently accessible. The new consent build has not been deployed.

| Technology | Provider and purpose | Duration and consent position |
| --- | --- | --- |
| Corporate HTML, scripts, fonts and media | Tech Ascend files served by the host. The preview host is Hostinger. | Browser and hosting cache rules apply. No app-controlled tracking storage or non-essential use observed. |
| Temporary form, route and display state | Tech Ascend uses in-memory React state. The site may read landing path and UTM labels into memory. | Current document or app session. No optional attribution tag, browser-store entry or live enquiry provider observed. Review any future attribution transmission separately. |
| `tech-ascend-cookie-preferences` | Tech Ascend first-party local storage. Its sole purpose is to remember and enforce a visitor's choice. It records allowed categories, action, time, expiry and the disclosure scope. No visitor ID or marketing use. | Written only after a visitor decides, and only when optional technology is configured. A choice authorises use for at most 90 days. An expired record is ignored and replaced on the next decision. This is treated as necessary to honour the visitor's settings. |
| GA4, GTM, Meta Pixel, GoHighLevel tracking and other optional technologies | No active corporate integrations. | Nothing loads. Consent is required before adding non-exempt uses. No statistical or appearance exception is assumed for future integrations. |
| Cloudflare Turnstile, Supabase and Resend | Implemented behind the general contact configuration. Turnstile is security verification and the others would support storing and delivering submissions. | No widget, cookie or calls observed. Before enabling, inventory actual browser technologies, recipients and retention and review any strictly necessary security exception for the actual setup. |
| Trustpilot, LinkedIn, WhatsApp, BA WorkXP and other outbound links | Separate websites. Links do not embed a widget or run a tracker on this site. | Third parties can use their own technologies once a visitor opens their site. TrustBox and Calendly are not embedded. |

Guidance reviewed: [ICO storage and access guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/) · [ICO consent management, records and withdrawal](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-manage-consent-in-practice) · [ICO relationship between PECR and UK GDPR](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-the-pecr-rules-relate-to-the-uk-gdpr/)

## Behaviour and activation requirements

- Consent is denied by default. Optional integrations start only if their category has a valid recorded grant for the current disclosure scope. An empty registry displays no banner. Enabled categories are shown together with their stated providers and purposes.
- The record is kept on the device. The 90-day period is a conservative initial design choice that balances remembering refusals with periodic renewal. Review it when optional integrations are approved. Adding or changing registry disclosures invalidates previous choices. Increment `consentRevision` for other changes that materially alter the scope.
- Withdrawal stops the affected adapter and removes its declared first-party cookies and browser storage. When an optional script has started, the page reloads with the new choices to stop residual execution. The controller also listens for changes across tabs. This cannot undo data already sent or directly clear third-party or HttpOnly cookies. Approve provider-specific opt-out, downstream notification, server-side or third-party cleanup and any evidence-retention requirements before adding a provider.
- Add approved adapters to `src/consent/technologies.ts`. Provide the category, vendor, informed purpose, a startup function and a synchronous shutdown function. Inventory every cookie name and scope and relevant local or session storage key. Keep cleanup definitions for retired integrations. Configure providers using their own documented controls and update the policies before activation. Verify all requests, including scripts indirectly loaded by other tags. Avoid unconditional tag snippets, pixels or preconnects outside the registry.
- For GA4 or Google Tag Manager, use basic consent mode with tags gated behind the correct choices. A tag manager must also enforce the required categories per tag. Keep advertising and personalisation denied unless the corresponding consent is present. Consent Mode v2 carries the visitor's choice to Google and does not collect consent itself. For Meta and GoHighLevel, review their configured tracking and shutdown behaviour independently. No vendor scripts or IDs are deployed by this change. [Google Consent Mode overview](https://developers.google.com/tag-platform/security/concepts/consent-mode)

## Verification

| Scenario | Observed result |
| --- | --- |
| Actual site, first visit | No banner, no optional requests and no preference record. Preferences panel showed current status. |
| First visit with optional integrations | Isolated build with three simulated providers showed the banner. Optional boxes were off and no provider requests occurred before a choice. |
| Reject or accept all | Reject wrote a denial and sent no provider requests on return. Accept all started the available scripts. Both choices use equivalent one-click controls. |
| Custom choices and returning visits | Selecting only Analytics started only its script. A reload and a second tab respected the saved decision. Saving a different selection updated the network behaviour. |
| Partial and full withdrawal | Withdrawing cleared declared first-party cookies and local and session storage, and the withdrawn category's recurring requests stopped after reload. Rejecting all stopped all simulated requests, including from the second open tab. |
| Expired or obsolete decision | No script was started and the banner requested a new decision. |
| Keyboard, accessibility and responsive | Footer button opened the native modal with Enter. Escape closed it and restored focus. Selected axe WCAG A/AA rules reported no violations for the tested preferences panels and fixture banners. Actual layout was checked at 320, 390 and 1440 px. |
| Footer and validation | All three policy links reach their own pages and Cookie Preferences launches independently. Production builds for both GitHub Pages and the Hostinger root setting, ESLint and both TypeScript project checks passed. |

The optional-tech tests used browser-intercepted scripts at a reserved test hostname in an isolated build. They performed real browser requests and set and cleared browser storage. The fixture is absent from the committed website.

| Screenshots | Desktop | Mobile |
| --- | --- | --- |
| Cookie Policy and footer | [Desktop](screenshots/cookie-policy-consent-desktop.png) | [Mobile](screenshots/cookie-policy-consent-mobile.png) |
| Current Cookie Preferences | [Desktop](screenshots/cookie-preferences-desktop.png) | [Mobile](screenshots/cookie-preferences-mobile.png) |
| Banner with simulated providers | [Desktop](screenshots/cookie-banner-fixture-desktop.png) | [Mobile](screenshots/cookie-banner-fixture-mobile.png) |
| Preference controls with simulated providers | [Desktop](screenshots/cookie-preferences-fixture-desktop.png) | [Mobile](screenshots/cookie-preferences-fixture-mobile.png) |
