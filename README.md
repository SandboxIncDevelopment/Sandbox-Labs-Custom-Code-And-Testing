# Sandbox Labs: Custom Code and Testing

Regression and accessibility tests for the Sandbox Labs Webflow site.

- Staging: https://sb-website-2024-test-c213fc9a42258a47f6.webflow.io
- Production: https://sandboxlabs.ca (also www.sandboxlabs.ca, sandboxlabs.es)
- Webflow site: "Sandbox Labs", id `691b51749e610024e9673498`

This repository follows the same setup as
[Sandbox-Website-Custom-Code-And-Testing](https://github.com/SandboxIncDevelopment/Sandbox-Website-Custom-Code-And-Testing),
so the same steps and the same Claude skill pattern work for both sites.

## What the tests do

The suite opens the site in a real browser at desktop (1440 px) and phone
(Pixel 7) sizes.

| Test file | What it checks |
|---|---|
| `tests/behaviour.spec.js` | For each page, records headings, landmarks, navigation, media, pop-ups and script output, and compares them with the stored baseline |
| `tests/interactions.spec.js` | Mobile menu, sideways scrolling, header links, speaker pop-up |
| `tests/visual.spec.js` | Full-page screenshots compared with the stored baseline |
| `tests/accessibility.spec.js` | axe-core scan (WCAG 2.2 A and AA), a keyboard walk of every page, and keyboard use of the skip link, pop-ups, tabs and mobile menu |

Pages covered: Home, Our Approach, Accelerator Program, Intro to AI, the three
case studies and the 404 page. Draft pages are left out. The list is in
`tests/pages.js`.

## First-time setup

The `baseline/` folder starts empty. Before the first `check` run:

1. Open **Actions** › **Regression tests** › **Run workflow**.
2. Keep the staging URL, choose **record-baseline**, and run it.
3. Look through the committed screenshots in `baseline/` to make sure staging
   looked right when they were taken.
4. Run **Accessibility audit** once, so there is a first report to compare with.

## Running the tests

Everything runs in GitHub Actions, so nothing needs installing.

**Regression tests** (`regression.yml`), inputs:

- `base_url`: the site to test, staging by default
- `mode`: `check` compares with the baseline; `record-baseline` saves a new one
- `visual`: `true` includes screenshot comparisons

Each `check` run publishes its results to the `regression-results` branch, in
a folder named after the site: `summary.md`, `summary.json` and `images/`
(each changed screenshot, and a copy with the changes highlighted).

**Accessibility audit** (`accessibility.yml`), input `base_url`. It writes
`reports/accessibility/<site>.md`. It does not fail when it finds problems, so
always read the report and compare it with the previous one.

**Snapshot page source** (`snapshot.yml`) saves the published page source into
`original/<site>/` as a backup of the inline custom code.

## Rules

- Record a new baseline only after production has been published and checked
  (Stage 3 of the update process). Recording it earlier turns a fault into the
  reference.
- Screenshots only compare reliably on the machine type that made them, so
  record and check in GitHub Actions, not on a laptop.
