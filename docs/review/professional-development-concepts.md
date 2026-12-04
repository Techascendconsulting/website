# Professional Development concept review

Both concepts open with “Experience the BA workplace before you land your first BA job.” The approved copy explains the practical business analysis training, structured workplace experience and expert guidance provided through BA WorkXP. Three business analysis photographs rotate through one large frame and two lower positions. The composition sits to the right on desktop and below the copy on mobile. The hero has a pause control and shows static images when reduced motion is enabled. The concept links at the top of the page switch the experience on the same route. The scroll story is the default for this development preview.

| Concept | Desktop screenshots | Mobile screenshots | Desktop recording | Mobile recording |
| --- | --- | --- | --- | --- |
| Scroll story | [Desktop](screenshots/professional-development-studio-desktop.png) | [Mobile](screenshots/professional-development-studio-mobile.png) | [Desktop](recordings/professional-development-studio-desktop.mp4) | [Mobile](recordings/professional-development-studio-mobile.mp4) |
| Interactive briefing | [Desktop](screenshots/professional-development-briefing-desktop.png) | [Mobile](screenshots/professional-development-briefing-mobile.png) | [Desktop](recordings/professional-development-briefing-desktop.mp4) | [Mobile](recordings/professional-development-briefing-mobile.mp4) |

The training introduction places the workshop image to the left of the approved copy on desktop and above it on mobile. Scrolling opens the image crop and brings two business analysis callouts together. Reduced-motion mode shows the complete workshop image and static callouts.

## Scroll story

Oversized typography opens a light, layered editorial composition. The page moves into a navy section where a pinned diagram changes as the reader moves from training and workplace expectations to practical capability and confidence. Scroll moves the orbit and the progress line in both directions, while the diagram pivots to show the current chapter. All chapters remain readable as ordinary page content.

## Interactive briefing

A dark, layered opening leads to an illustrative workplace situation. Visitors choose between conflicting priorities and an unclear brief, then select a response to see how it could affect the analysis. The console exchanges the brief, choices and feedback, followed by a readable overview of the same capabilities.

Both concepts close with two BA WorkXP meeting previews and links to learn more or register interest. The meeting views were verified in the source for the live BA WorkXP release (commit `1127e657`). The displayed images use archived app captures cropped to the participant tiles. The exercise uses generic workplace situations. It contains no internal projects or programme methods.

## Visual reference and checks

- Framer was opened and scrolled in Chrome. Its contrast between large typography and staged interface demonstrations informed the use of scale and layered visual explanation. [Framer](https://www.framer.com/)
- Manychat’s own site presented a browser challenge. The public visual archive provided the homepage composition and scroll-effects reference. [Manychat visual archive](https://www.details.so/inspo/site/manychat-com)
- The production build, lint and app TypeScript checks passed. Chromium checks exercised both concepts at 1440, 390 and 320 px, including reverse scroll, scenario selection and keyboard response, product preview switching, image loading and CTA targets. The mobile axe scan reported zero violations for the WCAG A/AA rules run.
- Reduced-motion mode keeps the content and interactions available with static decorative graphics and instantaneous exchanges. The full-page stills use this setting. The recordings use standard motion and show the earlier hero wording and product preview.
- The decision outstanding is which concept to develop further. This review covers Professional Development. The homepage motion follow-up is documented in the [corporate brand review](corporate-brand.md).
