# Lesson style guide

Every page in `docs/learning/teach/` (lessons, reference, anything new) follows this. The CSS in `assets/style.css` already implements the typography half. Don't override it per page. The writing half is on you each time you write a lesson.

## Typography: the numbers and where they come from

| Rule | Value in `style.css` | Source |
| --- | --- | --- |
| Body size 15–25px | `html { font-size: 125% }` = 20px, as a % so the reader's browser setting still scales it. The learner found 19px too small, so stay at 20px or above | Butterick, [point size](https://practicaltypography.com/point-size.html) |
| Font families | Source Serif 4 for body text and `h1`/`h2`; Inter for UI text (labels, `h3`, boxes: callouts, win, flow, footer); JetBrains Mono for code. The learner tried all-sans and asked to keep this mix | learner preference (2026-12-03) |
| Line height 1.5–2 for body text | `body { line-height: 1.6 }` | W3C [technique C21](https://www.w3.org/WAI/WCAG21/Techniques/css/C21), [WCAG 1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation) |
| Line length 50–75 characters | prose capped at `max-width: 66ch` of the serif (≈70 chars); code and tables may use the full 40rem column | Baymard, [line length](https://baymard.com/blog/line-length-readability); Butterick, [line length](https://practicaltypography.com/line-length.html) (45–90) |
| Paragraph gap ≥ 1.5 × line spacing (baseline to baseline) | `p { margin-bottom: 1.25em }` → 1.6em + 1.25em ≥ 2.4em | [WCAG 1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation) |
| Left-aligned, never justified | `text-align: left` | WCAG 1.4.8 |
| Contrast ≥ 4.5:1 for text, light and dark themes | all text/background pairs checked; lowest is `--muted` on `--surface` at 4.87 | WCAG 1.4.3 |
| Survives user spacing overrides | no fixed heights on text containers | [WCAG 1.4.12](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing) |

House rules on top of those:

- **Use the type-scale tokens, never raw sizes:** `--text-xs` (16px) for short labels only (crumbs, table headers, box titles, step numbers); `--text-sm` (18px) for code, sidenotes and captions; `--text-md` (20px) for body text and every box someone reads (callouts, tasks, quiz, tables); `--text-lg` (23px) for the subtitle, `h3` and `.key`. Only `h1`/`h2` have their own sizes.
- **Nothing a person reads as a sentence goes below `--text-sm`.**
- **All caps** only for labels of three words or fewer. Never for headings or sentences.
- **No new inline `style=""`** and no page-level `<style>`. If a page needs a new look, add a named component to `style.css` and list it below.

## Components: when to use which

| Component | Use for | Limit |
| --- | --- | --- |
| `.win` | The one outcome of the lesson, at the top | 1 per lesson, ≤ 3 sentences |
| `.key` (on a `<p>`) | The single sentence to remember from a section | ≤ 1 per section, 1–2 sentences |
| `.compare` with `.good` / `.bad` | ✓/✗ or before/after comparisons of two code shapes | 2 columns; each pre ≤ 4 lines |
| `.callout` | Warnings, “which one should I use?”, asides | ≤ 4 sentences; split with `<br>` for distinct cases |
| `.sidenote` | Sources, JS analogies, “you saw this in lesson N” | 1–2 sentences |
| `table` | Lookups: “you want → call → you get back”, troubleshooting | ≤ 3 columns; one fact per cell |
| `.flow` | Ordered pipelines (request lifecycle, binding steps) | ≤ 6 steps |
| `.tasks` | Hands-on steps | Group under `h3`s (Warm-up / Experiments / On your own), ≤ 4 items per group, **unique `data-key` per list** (e.g. `0010-warmup`), or checkbox progress collides |
| `.quiz` | Recall at the end | Equal-length options, vary the correct position, last 2 from earlier lessons |

## Writing: chunking

- **One idea per paragraph, ≤ 3 sentences.** If you write “Also,” or “Then,”, start a new paragraph.
- **Code before explanation** when the code is short. Show it, then say what to notice.
- **One concept per `h2`.** A section that needs more than 2 `h3`s is two sections.
- **Never more than ~4 sentences of running text in a row** without a code block, table, list, or box to break it up.
- **Troubleshooting is a table** (`You see` → `Do this`), not a paragraph of “if X then Y” clauses.
- **Lists over “X, Y and Z” sentences** once there are 3+ items that each need explaining.
- **Before you publish:** check every factual claim about Laravel against `vendor/`, not memory. Lesson 0004 shipped two wrong claims that way.

## Checklist before you publish a lesson

1. No inline styles; only components listed above.
2. No paragraph over 3 sentences; no section with more than ~4 sentences in a row with nothing breaking them up.
3. Each `h2` has at most one `.key`.
4. Every `.tasks` list has a unique `data-key`.
5. HTML parses with no unclosed tags (a quick `html.parser` pass is enough).
6. Claims about framework behaviour are verified against `vendor/` or by running them in tinker.
