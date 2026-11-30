# Development and verification

This is a buildless static application. It uses browser storage and needs no
server, account, external font or API key. Publish the files in this directory
at the repository root for GitHub Pages; retain `.nojekyll`.

## Files

- `index.html`, `app.js`, `style.css`: tests, dashboard, exams and responsive UI.
- `verbal.js`, `mechanical-concepts.js`, `technical-scenarios.js`, `bank.js`:
  question text, procedural references, numeric templates and stable IDs.
- `technical-advanced.js`: ten fictional passages with four Advanced questions each.
- `diagrams.js`: SVG mechanical diagrams.
- `vocabulary.html`, `vocabulary.js`, `vocabulary.css`: vocabulary activities.
- `vocabulary-data.js`, `vocabulary-examples.js`: translations, definitions,
  examples and conservative exclusions for similar meaning distractors.
- `word-help.js`: contextual vocabulary help in verbal practice.
- `progress-tools.js`: scoped reset dialogs shared by both pages.
- `electrician.webp`: the lossless hero illustration.
- `quality-legacy-fixtures.json`: reference fixtures for old answer orders.

## Local preview

Serve this directory over HTTP (for example `python -m http.server 8000`) and
open `http://localhost:8000/`. File previews may have different storage behavior.

## Checks

Requires Node.js. Browser checks also require Playwright and an installed
Chromium browser. Install Playwright in a separate development tools directory
with `npm install playwright`; set `PLAYWRIGHT_MODULE` to that package's absolute
directory. Set `BROWSER_EXECUTABLE` to the installed Chrome/Chromium executable,
or use Playwright's installed browser. No dependencies are served to visitors.

Run from this directory:

```text
node verify.cjs
node verify.cjs --browser
node verify-quality.cjs
node verify-update.cjs
node verify-library.cjs
node verify-vocabulary.cjs
node verify-editorial.cjs
node verify-technical.cjs
```

`verify.cjs` checks 440 questions, 80 diagram items, numeric variations and
answer-position distribution; its browser mode covers practice and exams.
The remaining scripts cover old progress compatibility, reset scopes,
vocabulary, hidden words, review lists and responsive layouts.
The editorial checks exercise seeded meaning quizzes, close-sense exclusions,
footer alignment and link-preview metadata on three viewport sizes.

Browser tests use disposable origins and storage, not the live site's progress.
After fragment navigation, wait for the expected screen or content rather than
reading an existing element immediately. Keep test selection deterministic when
assertions depend on earlier review membership. Correct practice answers do not
automatically remove words from My words. Learn records views, not correctness.

## Compatibility and content edits

Storage keys are `mb-trades-trainer-v1` and `mb-trades-vocabulary-v1`. Do not
rename them to ship ordinary updates. Keep question IDs stable and avoid
reordering source rows. Current sessions snapshot option order. Older indexed
answers use `legacyOptions`; retain the legacy fixtures and migration checks.
If changing an answer or distractor, explicitly preserve the old mapping.

Technical Understanding uses level 1 for the original 80 Foundational questions
and level 3 for 40 Advanced questions (ten passages). There is no Intermediate
technical pool. Level 0 selects mixed practice; other sections retain their
existing Adaptive/Foundational/Intermediate/Advanced controls. New technical
practice and exams default to Foundational. Mixed practice balances the levels;
mixed exams use both pools up to their available capacities. Shared references
stay contiguous within newly selected technical sets, except retry insertions
and review lists, which retain their existing mistake-priority behavior.

The one-time `technicalLevelsVersion` migration only normalizes old technical
practice session/result filter labels to Foundational. It does not alter their
IDs, answer choices or recorded scores. Exam difficulty is persisted separately
from timing presets. Advanced passages are longer; users can adjust training
minutes rather than treating a preset as an official exam limit.

Use reviewed, unambiguous answer options. Token matching and curated semantic
exclusions reduce ambiguity but cannot certify every generated meaning quiz.
Review new sense overlaps, translations, examples and scientific assumptions.
Meaning-group entries deliberately exclude near senses even when they are not
exact synonyms. Hidden words stay excluded from new vocabulary activities.

Increment asset query versions in both HTML pages after updating shared assets.
Open Graph title, description and URL metadata are page-specific. Preview apps
may cache older metadata. No preview image is configured.

Future AI generation must go through a trusted server with validation and human
review; never embed provider credentials in these public files. Local numeric
variation already works without an AI service.

Before release, run the checks, inspect desktop/tablet/mobile layouts, test old
progress fixtures and package the complete directory, including `.nojekyll`.
Desktop mobile emulation does not replace a real iPad Edge check. Verification
scripts and this file may remain public; they are development references.
