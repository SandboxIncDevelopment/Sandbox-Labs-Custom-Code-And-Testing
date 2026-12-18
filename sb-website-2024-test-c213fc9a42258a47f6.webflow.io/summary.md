# Regression check: sb-website-2024-test-c213fc9a42258a47f6.webflow.io

Run 2026-12-18 against https://sb-website-2024-test-c213fc9a42258a47f6.webflow.io, at desktop and mobile sizes. [Open the run](https://github.com/SandboxIncDevelopment/Sandbox-Labs-Custom-Code-And-Testing/actions/runs/50346234505) for the full side-by-side report.

**6 differences from the baseline, on 3 pages: accelerator-program, home, intro-to-ai.**

- Tests passed: 33
- Tests failed: 6
- Passed only on a second try: 0
- Skipped: 1

A difference is not always a fault. A content edit is expected to change the page it was made on. A difference on a page nobody meant to change is the one to look into.

## What differs

| Page | Size | Check | What changed |
|---|---|---|---|
| accelerator-program | mobile | screenshot | The page looks different from the baseline screenshot. |
| home | mobile | screenshot | The page looks different from the baseline screenshot. |
| intro-to-ai | desktop | behaviour | 18 lines no longer present, 8 new. |
| intro-to-ai | desktop | screenshot | The page looks different from the baseline screenshot. |
| intro-to-ai | mobile | behaviour | 18 lines no longer present, 8 new. |
| intro-to-ai | mobile | screenshot | The page looks different from the baseline screenshot. |

## Skipped

A test is skipped when the feature it checks is not on the site being tested.

- mobile menu opens and its links work (desktop)

## Differences in detail

### accelerator-program, mobile: screenshot

Changed areas are highlighted in red.

![accelerator-program at mobile size, changed areas highlighted](images/mobile/accelerator-program-diff.png)

Compare: [how it looks now](images/mobile/accelerator-program-actual.png) · [the baseline](https://github.com/SandboxIncDevelopment/Sandbox-Labs-Custom-Code-And-Testing/blob/033d3488934427f1914020300211a86aa9175ed2/baseline/mobile/accelerator-program.png)

### home, mobile: screenshot

Changed areas are highlighted in red.

![home at mobile size, changed areas highlighted](images/mobile/home-diff.png)

Compare: [how it looks now](images/mobile/home-actual.png) · [the baseline](https://github.com/SandboxIncDevelopment/Sandbox-Labs-Custom-Code-And-Testing/blob/033d3488934427f1914020300211a86aa9175ed2/baseline/mobile/home.png)

### intro-to-ai, desktop: behaviour

Compare: [what the site produced](data/desktop/intro-to-ai-behaviour-actual.json) · [the baseline](https://github.com/SandboxIncDevelopment/Sandbox-Labs-Custom-Code-And-Testing/blob/033d3488934427f1914020300211a86aa9175ed2/baseline/desktop/intro-to-ai-behaviour.json)

Lines starting with `-` were in the baseline and are gone. Lines starting with `+` are new.

```diff
- "h3: The field gets its name",
- "h3: The Logic Theorist",
- "h3: The first “AI winter”",
- "h3: Expert systems",
- "h3: A second winter",
- "h3: Deep learning takes off",
- "h3: The transformer",
- "h3: The first GPT",
- "h3: Language models get much bigger",
- "h3: Pictures from words, for everyone",
- "h3: Models that “think” before answering",
- "h3: Cheaper reasoning shakes the industry",
- "h3: AI brings video to life",
- "h3: AI starts doing the work",
- "#main"
- "Test your knowledge -> /intro-to-ai#knowledge-check",
- "total": 3,
- "decorative": 0
+ "h3: AI gets its name, and its first program",
+ "h3: The transformer and the first GPT",
+ "h3: AI that reasons, then gets cheaper",
+ "h3: Introducing Agentic AI",
+ "#main",
+ "#how-it-works"
+ "total": 20,
… 1 more lines
```

### intro-to-ai, desktop: screenshot

Changed areas are highlighted in red.

![intro-to-ai at desktop size, changed areas highlighted](images/desktop/intro-to-ai-diff.png)

Compare: [how it looks now](images/desktop/intro-to-ai-actual.png) · [the baseline](https://github.com/SandboxIncDevelopment/Sandbox-Labs-Custom-Code-And-Testing/blob/033d3488934427f1914020300211a86aa9175ed2/baseline/desktop/intro-to-ai.png)

### intro-to-ai, mobile: behaviour

Compare: [what the site produced](data/mobile/intro-to-ai-behaviour-actual.json) · [the baseline](https://github.com/SandboxIncDevelopment/Sandbox-Labs-Custom-Code-And-Testing/blob/033d3488934427f1914020300211a86aa9175ed2/baseline/mobile/intro-to-ai-behaviour.json)

Lines starting with `-` were in the baseline and are gone. Lines starting with `+` are new.

```diff
- "h3: The field gets its name",
- "h3: The Logic Theorist",
- "h3: The first “AI winter”",
- "h3: Expert systems",
- "h3: A second winter",
- "h3: Deep learning takes off",
- "h3: The transformer",
- "h3: The first GPT",
- "h3: Language models get much bigger",
- "h3: Pictures from words, for everyone",
- "h3: Models that “think” before answering",
- "h3: Cheaper reasoning shakes the industry",
- "h3: AI brings video to life",
- "h3: AI starts doing the work",
- "#main"
- "Test your knowledge -> /intro-to-ai#knowledge-check",
- "total": 3,
- "decorative": 0
+ "h3: AI gets its name, and its first program",
+ "h3: The transformer and the first GPT",
+ "h3: AI that reasons, then gets cheaper",
+ "h3: Introducing Agentic AI",
+ "#main",
+ "#how-it-works"
+ "total": 20,
… 1 more lines
```

### intro-to-ai, mobile: screenshot

Changed areas are highlighted in red.

![intro-to-ai at mobile size, changed areas highlighted](images/mobile/intro-to-ai-diff.png)

Compare: [how it looks now](images/mobile/intro-to-ai-actual.png) · [the baseline](https://github.com/SandboxIncDevelopment/Sandbox-Labs-Custom-Code-And-Testing/blob/033d3488934427f1914020300211a86aa9175ed2/baseline/mobile/intro-to-ai.png)
