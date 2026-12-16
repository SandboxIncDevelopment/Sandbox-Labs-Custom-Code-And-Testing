# Accessibility audit: sb-website-2024-test-c213fc9a42258a47f6.webflow.io

Run 2026-12-16 against https://sb-website-2024-test-c213fc9a42258a47f6.webflow.io. 8 pages, at desktop and mobile sizes.

This report is produced by automated checks. They find a share of real problems, not all of them: a screen reader pass and a human review of alt text, link wording and motion are still needed.

## Summary

- **WCAG 2.2 A/AA failures:** 4 rules, 47 elements.
- **By severity:** 47 serious.
- **Best-practice findings:** 3 rules, 113 elements.
- **Needs a human decision:** 4 rules, 158 elements.

## WCAG failures

| Rule | Severity | WCAG | Pages | Elements |
|---|---|---|---|---|
| [ARIA commands must have an accessible name](https://dequeuniversity.com/rules/axe/4.14/aria-command-name?application=playwright) | serious | 4.1.2 | 1 | 18 |
| [Links must have discernible text](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright) | serious | 2.4.4, 4.1.2 | 1 | 16 |
| [Frames must have an accessible name](https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright) | serious | 4.1.2 | 5 | 12 |
| [Elements must only use permitted ARIA attributes](https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright) | serious | 4.1.2 | 1 | 1 |

### ARIA commands must have an accessible name

Rule `aria-command-name`. Pages: accelerator-program.

- **accelerator-program** `#RKLvFxycZFWcaRx12SCqU`
  - `<div class="speakers-card card-2027" aria-controls="fs-modal-4-popup" id="RKLvFxycZFWcaRx12SCqU" fs-modal-element="open-4" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="false" aria-roledescription="ope`
  - Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element has no title attribute
- **accelerator-program** `#\35 jV4ZbRauc3iBoRwxOZ3p`
  - `<div class="speakers-card card-2027" aria-controls="fs-modal-3-popup" id="5jV4ZbRauc3iBoRwxOZ3p" fs-modal-element="open-3" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="false" aria-roledescription="ope`
  - Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element has no title attribute
- **accelerator-program** `#UA8Maff0lmSqraa7R6E4w`
  - `<div class="speakers-card card-2027" aria-controls="fs-modal-5-popup" id="UA8Maff0lmSqraa7R6E4w" fs-modal-element="open-5" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="false" aria-roledescription="ope`
  - Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element has no title attribute
- **accelerator-program** `#\34 HyAesifjgr2D0y9ompDD`
  - `<div class="speakers-card card-2027" aria-controls="fs-modal-6-popup" id="4HyAesifjgr2D0y9ompDD" fs-modal-element="open-6" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="false" aria-roledescription="ope`
  - Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element has no title attribute
- **accelerator-program** `#jqTfGMEo9WU7U6dD2SOLh`
  - `<div class="speakers-card card-2027" aria-controls="fs-modal-7-popup" id="jqTfGMEo9WU7U6dD2SOLh" fs-modal-element="open-7" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="false" aria-roledescription="ope`
  - Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element has no title attribute
- **accelerator-program** `#K_FV4TEzeiDwI7Xk_OM7x`
  - `<div class="speakers-card card-2027" aria-controls="fs-modal-8-popup" id="K_FV4TEzeiDwI7Xk_OM7x" fs-modal-element="open-8" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="false" aria-roledescription="ope`
  - Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element has no title attribute
- ...and 12 more.

### Links must have discernible text

Rule `link-name`. Pages: our-approach.

- **our-approach** `.our-approach-hero-graphic-desktop > .project-alignment-link-block.w-inline-block[href="#project-alignment-section"]`
  - `<a href="#project-alignment-section" class="project-alignment-link-block w-inline-block">`
  - Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist o
- **our-approach** `.our-approach-hero-graphic-desktop > .user-research-link-block.w-inline-block[href$="#user-research-section"]`
  - `<a href="#user-research-section" class="user-research-link-block w-inline-block">`
  - Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist o
- **our-approach** `.our-approach-hero-graphic-desktop > .identify-opportunities-link-block.w-inline-block[href="#ideation-and-user-testing"]`
  - `<a href="#ideation-and-user-testing" class="identify-opportunities-link-block w-inline-block">`
  - Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist o
- **our-approach** `.our-approach-hero-graphic-desktop > .protoyping-link-block.w-inline-block[href$="#prototyping-section"]`
  - `<a href="#prototyping-section" class="protoyping-link-block w-inline-block">`
  - Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist o
- **our-approach** `.our-approach-hero-graphic-desktop > .solutions-and-dissemination-link-block.w-inline-block[href="#solutions-and-dissemination"]`
  - `<a href="#solutions-and-dissemination" class="solutions-and-dissemination-link-block w-inline-block">`
  - Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist o
- **our-approach** `.approach-process-side-graphic > .project-alignment-link-block.w-inline-block[href="#project-alignment-section"]`
  - `<a href="#project-alignment-section" class="project-alignment-link-block w-inline-block">`
  - Fix all of the following: Element is in tab order and does not have accessible text Fix any of the following: Element does not have text that is visible to screen readers aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist o
- ...and 10 more.

### Frames must have an accessible name

Rule `frame-title`. Pages: college-toolkit-casestudy, dive-casestudy, home, liuna-506-casestudy, not-found.

- **college-toolkit-casestudy** `.portfolio-hero-image-container > div:nth-child(2) > iframe`
  - `<iframe src="https://player.vimeo..." frameborder="0" allow="autoplay; fullscreen..." style="position: absolute; ..." data-ready="true">`
  - Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's default semantics were not overridden with role="none" or role="pre
- **college-toolkit-casestudy** `#w-node-afc0321e-df4b-17c6-bf7e-a73cf0c112ea-9fb205f4 > div:nth-child(2) > iframe`
  - `<iframe src="https://player.vimeo.com/video/1129291612?background=1&amp;muted=1&amp;loop=1&amp;autopause=false" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write" style="position: absolute;`
  - Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's default semantics were not overridden with role="none" or role="pre
- **college-toolkit-casestudy** `.image-block-5-video-container-background > div:nth-child(2) > iframe`
  - `<iframe src="https://player.vimeo..." frameborder="0" allow="autoplay; fullscreen..." style="position: absolute; ..." data-ready="true">`
  - Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's default semantics were not overridden with role="none" or role="pre
- **college-toolkit-casestudy** `.image-block-7-video-container-background > div:nth-child(2) > iframe`
  - `<iframe src="https://player.vimeo..." frameborder="0" allow="autoplay; fullscreen..." style="position: absolute; ..." data-ready="true">`
  - Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's default semantics were not overridden with role="none" or role="pre
- **college-toolkit-casestudy** `.image-block-8-video-container > div:nth-child(2) > iframe`
  - `<iframe src="https://player.vimeo.com/video/1131418515?autoplay=1&muted=1&badge=0&autopause=0&player_id=0&app_id=58479" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write" style="position: a`
  - Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's default semantics were not overridden with role="none" or role="pre
- **dive-casestudy** `iframe`
  - `<iframe src="https://player.vimeo.com/video/1040887545?autoplay=1&muted=1&badge=0&loop=1&autopause=0&player_id=0&app_id=58479" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write" style="posi`
  - Fix any of the following: Element has no title attribute aria-label attribute does not exist or is empty aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty Element's default semantics were not overridden with role="none" or role="pre
- ...and 6 more.

### Elements must only use permitted ARIA attributes

Rule `aria-prohibited-attr`. Pages: home.

- **home** `.paragraph---l-3`
  - `<p class="paragraph---l-3 centre-align" aria-label="Where research and creative minds converge to investigate problems, generate ideas, and bring solutions to life that empower learners, communities, and organizations.">`
  - Fix all of the following: aria-label attribute cannot be used on "p" elements with no valid role attribute.

## Best-practice findings

Not WCAG failures on their own, but they usually make a page harder to use with assistive technology.

| Rule | Severity | WCAG | Pages | Elements |
|---|---|---|---|---|
| [All page content should be contained by landmarks](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright) | moderate |  | 7 | 102 |
| [The skip-link target should exist and be focusable](https://dequeuniversity.com/rules/axe/4.14/skip-link?application=playwright) | moderate |  | 6 | 6 |
| [Document should have one main landmark](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright) | moderate |  | 5 | 5 |

### All page content should be contained by landmarks

Rule `region`. Pages: accelerator-program, college-toolkit-casestudy, dive-casestudy, home, liuna-506-casestudy, not-found, our-approach.

- **accelerator-program** `.standard-hero-section`
  - `<section class="standard-hero-section accelerator-override">`
  - Fix any of the following: Some page content is not contained by landmarks
- **accelerator-program** `.ai-accelerator-buttons-and-photo-grid`
  - `<section class="ai-accelerator-buttons-and-photo-grid">`
  - Fix any of the following: Some page content is not contained by landmarks
- **accelerator-program** `.overview-section`
  - `<section id="Who-We-Are-Section" class="overview-section accelerator-2027">`
  - Fix any of the following: Some page content is not contained by landmarks
- ...and 99 more.

### The skip-link target should exist and be focusable

Rule `skip-link`. Pages: accelerator-program, college-toolkit-casestudy, dive-casestudy, home, liuna-506-casestudy, our-approach.

- **accelerator-program** `.skip-link`
  - `<a href="#main" class="skip-link">Skip to content</a>`
  - Fix any of the following: No skip link target
- **college-toolkit-casestudy** `.skip-link`
  - `<a href="#main" class="skip-link">Skip to content</a>`
  - Fix any of the following: No skip link target
- **dive-casestudy** `.skip-link`
  - `<a href="#main" class="skip-link">Skip to content</a>`
  - Fix any of the following: No skip link target
- ...and 3 more.

### Document should have one main landmark

Rule `landmark-one-main`. Pages: college-toolkit-casestudy, dive-casestudy, liuna-506-casestudy, not-found, our-approach.

- **college-toolkit-casestudy** `html`
  - `<html data-wf-domain="sb-website-2024-test-c213fc9a42258a47f6.webflow.io" data-wf-page="691c7d7a593d67f29fb205f4" data-wf-site="691b51749e610024e9673498" lang="en" class=" w-mod-js w-mod-ix">`
  - Fix all of the following: Document does not have a main landmark
- **dive-casestudy** `html`
  - `<html data-wf-domain="sb-website-2024-test-c213fc9a42258a47f6.webflow.io" data-wf-page="691cba9f435f5d6a1550af11" data-wf-site="691b51749e610024e9673498" lang="en" class=" w-mod-js w-mod-ix">`
  - Fix all of the following: Document does not have a main landmark
- **liuna-506-casestudy** `html`
  - `<html data-wf-domain="sb-website-2024-test-c213fc9a42258a47f6.webflow.io" data-wf-page="691cb35c4825112427bccf57" data-wf-site="691b51749e610024e9673498" lang="en" class=" w-mod-js w-mod-ix">`
  - Fix all of the following: Document does not have a main landmark
- ...and 2 more.

## Needs a human decision

The scanner could not tell whether these pass, most often colour contrast over an image, video or gradient.

| Rule | Severity | WCAG | Pages | Elements |
|---|---|---|---|---|
| [Frames should be tested with axe-core](https://dequeuniversity.com/rules/axe/4.14/frame-tested?application=playwright) | critical |  | 6 | 13 |
| [Elements must meet minimum color contrast ratio thresholds](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright) | serious | 1.4.3 | 4 | 142 |
| [Elements must have their visible text as part of their accessible name](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright) | serious | 2.5.3 | 1 | 2 |
| [Elements must only use permitted ARIA attributes](https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright) | serious | 4.1.2 | 1 | 1 |

## Keyboard walk

Pressing Tab from the top of each page to the end.

### desktop

| Page | Tab stops | Reached the end | Skip link | No visible focus | Focus on hidden element | Focus covered | Mouse-only controls | Video frames in tab order |
|---|---|---|---|---|---|---|---|---|
| accelerator-program | 52 | yes | yes | 0 | 0 | 2 | 5 | 0 |
| college-toolkit-casestudy | 21 | yes | yes | 0 | 0 | 0 | 0 | 5 |
| dive-casestudy | 17 | yes | yes | 0 | 0 | 0 | 0 | 1 |
| home | 21 | yes | yes | 0 | 0 | 0 | 0 | 1 |
| intro-to-ai | 74 | yes | yes | 0 | 0 | 0 | 0 | 0 |
| liuna-506-casestudy | 20 | yes | yes | 0 | 0 | 0 | 0 | 4 |
| not-found | 14 | yes | no | 0 | 0 | 0 | 0 | 1 |
| our-approach | 32 | yes | yes | 0 | 0 | 0 | 0 | 1 |

### mobile

| Page | Tab stops | Reached the end | Skip link | No visible focus | Focus on hidden element | Focus covered | Mouse-only controls | Video frames in tab order |
|---|---|---|---|---|---|---|---|---|
| accelerator-program | 59 | yes | yes | 0 | 0 | 2 | 0 | 0 |
| college-toolkit-casestudy | 18 | yes | yes | 0 | 0 | 0 | 0 | 5 |
| dive-casestudy | 14 | yes | yes | 0 | 0 | 0 | 0 | 1 |
| home | 18 | yes | yes | 0 | 0 | 3 | 0 | 1 |
| intro-to-ai | 71 | yes | yes | 0 | 0 | 0 | 0 | 0 |
| liuna-506-casestudy | 17 | yes | yes | 0 | 0 | 0 | 0 | 4 |
| not-found | 12 | yes | no | 0 | 0 | 0 | 0 | 1 |
| our-approach | 25 | yes | yes | 0 | 0 | 0 | 0 | 1 |

### Focus covered by another element

The focused element sits underneath something else, such as a fixed navigation bar.

- **accelerator-program**: `div#K2zO3C6zsAaJXnzn5cnQY.speakers-card "Javi CreusIdeasForChangeJavier Creus is a strategist, entrep"` (desktop only), `div#GWaadLDN1VO84RUls4-6c.speakers-card "B CavelloAspen InstituteB Cavello is a technology and facili"` (desktop only), `div#x1pEXvMRcftkzUE48X-sH.speakers-card "Tatiana FernándezSharedAgendasTatiana Fernández is an econom"` (mobile only), `div#WRK_hEu24iKZL7AW9I6g3.speakers-card "Maja Bogataj JančičOpen Data and Intellectual Property Insti"` (mobile only)
- **home**: `a.link-4 "Sandbox Inc."` (mobile only), `a.ai-accelerator-hero-link "Our approach"` (mobile only), `a.ai-accelerator-hero-link "Explore our team"` (mobile only)

### Controls that only work with a mouse

Styled as clickable but not reachable with Tab. This is a heuristic, so confirm by eye.

- **accelerator-program**: `div.speakers-card "Patricia MangeolSandbox LabsPatricia Mangeol is the Director"` (desktop only), `div.speakers-card "Rodrigo Cetina PresuelUPF-Barcelona School of ManagementRodr"` (desktop only), `div.speakers-card "Albert Cañigueral BagóBarcelona Supercomputing CenterAlbert "` (desktop only), `div.speakers-card "Carole ViaeneOpen Earth FoundationCarole Viaene is a Senior "` (desktop only), `div.speakers-card "Stuart ElliottOECDStuart W. Elliott is a senior analyst at t"` (desktop only)

### Tab stops with no name

Focusable elements with no text or label.

- **not-found**: `a.brand-3`
- **our-approach**: `a.project-alignment-link-block`, `a.user-research-link-block`, `a.identify-opportunities-link-block`, `a.protoyping-link-block`, `a.solutions-and-dissemination-link-block`, `a.scroll-to-top-link` (mobile only)

### Small targets

Focusable elements smaller than 24 by 24 CSS pixels (WCAG 2.5.8).

- **Every page** (navigation and footer): `a.footer-link-2 "Our approach" (122x20)`, `a.footer-link-2 "Intro to AI" (122x20)`, `a.footer-link-2 "AI-Accelerator" (122x20)`, `a.footer-link-2 "Clients" (54x20)`, `a.footer-link-2 "Sandbox Inc" (98x20)`, `a.footer-link "info@sandboxinc.ca" (147x20)`, `a.footer-small-link-2 "Terms of use" (91x20)`, `a.footer-small-link-2 "Privacy policy" (100x20)`, `a.footer-link-2 "Our approach" (112x20)`, `a.footer-link-2 "Intro to AI" (112x20)`, `a.footer-link-2 "AI-Accelerator" (112x20)`, `a.footer-link-2 "Clients" (50x20)`, `a.footer-link-2 "Sandbox Inc" (88x20)`
- **accelerator-program**: `a.link-5 "Sandbox Labs" (100x20)` (desktop only), `a.link-5 "Norrsken House Barcelona" (191x20)` (desktop only), `a.link-5 "Norrsken House Barcelona" (182x19)` (mobile only)
- **intro-to-ai**: `button.gt "LLMs" (40x23)` (desktop only), `button.gt "AI agents" (67x23)` (desktop only), `a. "community of experts and practitioners" (312x23)` (desktop only), `a.footer-link-3 "Terms of use" (91x19)`, `a.footer-link-3 "Privacy policy" (100x19)`, `button.gt "patterns" (60x23)` (mobile only), `button.gt "generative AI" (95x23)` (mobile only), `button.gt "training text" (85x23)` (mobile only), `button.gt "model" (42x22)` (mobile only), `button.gt "neural network" (104x22)` (mobile only), and 4 more
- **home**: `a.link-4 "Sandbox Inc." (102x23)` (mobile only)

### Page structure

- **Language set on the page:** yes, on every page.
- **Main landmark:** missing on accelerator-program, college-toolkit-casestudy, dive-casestudy, home, liuna-506-casestudy, not-found, our-approach.
- **Skip link:** present on some pages.

## Keyboard operation of widgets

| Check | Page | Size | Result | Detail |
|---|---|---|---|---|
| Skip link is the first Tab stop | / | desktop | works | {"text":"Skip to content","href":"#main","onScreen":true} |
| Skip link is visible when focused | / | desktop | works | Press Tab once on a freshly loaded page. |
| Skip link moves keyboard focus past the navigation | / | desktop | does not work | {"afterEnter":{"focused":"section.standard-hero-section","inMain":false,"inNav":false},"afterTab":{"focused":"iframe.","inMain":false,"inNav":false}} |
| Pop-up opens with Enter | /accelerator-program | desktop | does not work | Focus the first pop-up trigger and press Enter. |
| Pop-up opens with Enter | /intro-to-ai | desktop | works | Focus the first pop-up trigger and press Enter. |
| Focus moves into the open pop-up | /intro-to-ai | desktop | works | Checked right after opening. |
| Pop-up closes with Escape | /intro-to-ai | desktop | works | Press Escape while it is open. |
| Focus returns to the trigger after closing | /intro-to-ai | desktop | works | Checked after Escape. |
| Tabs move with the arrow keys | /intro-to-ai | desktop | works | Focus the first tab and press the right arrow. |
| Skip link is the first Tab stop | / | mobile | works | {"text":"Skip to content","href":"#main","onScreen":true} |
| Skip link is visible when focused | / | mobile | works | Press Tab once on a freshly loaded page. |
| Skip link moves keyboard focus past the navigation | / | mobile | does not work | {"afterEnter":{"focused":"section.standard-hero-section","inMain":false,"inNav":false},"afterTab":{"focused":"iframe.","inMain":false,"inNav":false}} |
| Pop-up opens with Enter | /accelerator-program | mobile | does not work | Focus the first pop-up trigger and press Enter. |
| Pop-up opens with Enter | /intro-to-ai | mobile | works | Focus the first pop-up trigger and press Enter. |
| Focus moves into the open pop-up | /intro-to-ai | mobile | works | Checked right after opening. |
| Pop-up closes with Escape | /intro-to-ai | mobile | works | Press Escape while it is open. |
| Focus returns to the trigger after closing | /intro-to-ai | mobile | works | Checked after Escape. |
| Tabs move with the arrow keys | /intro-to-ai | mobile | works | Focus the first tab and press the right arrow. |
| Mobile menu opens with Enter | / | mobile | works | Focus the menu button and press Enter. |
| Focus moves into the open mobile menu | / | mobile | works | Press Tab once after opening. |
| Mobile menu closes with Escape | / | mobile | works | Press Escape while the menu is open. |
