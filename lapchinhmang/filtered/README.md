# INT1433 filtered question sets

Source: current live site `https://thi.drakefamtax.id.vn/` — embedded bank **v2026-12-29.1035** (1035 questions).

## Rules

- **Length** = rendered width in pixels of `option.text.strip()` using the app's option font (Segoe UI regular 17px, matching `.option { font-size: 1.0625rem }` on Windows). Uppercase and wide glyphs count more than lowercase/narrow glyphs.
- **"Not the longest"** = the correct option is not the *unique* longest option by rendered width. Ties at max width count as "not longest".
- **Out-of-bound** = chapters 10–15 / gist groups (outside core topics 1–9); in the admin API these are `excluded=true`, `chapter=0`.

## Re-filter note

Bucket 1 was re-filtered with the rendered-width rule: 32 single-answer questions whose correct option became the unique longest were reclassified (19 core removed from the bank, 13 out-of-bound moved to bucket 3). Questions already in bucket 3 were not re-checked; the bank keeps 772 questions.

## Buckets (match the app's 3 groups, 772 total)

| # | File | Count | Rule |
|---|------|-------|------|
| 1 | `1_single_not_longest.json` | 399 | 1 correct answer, correct option not the unique longest by rendered width. 237 core (ch. 1–9) + 162 out-of-bound. |
| 2 | `2_two_answers.json` | 55 | Core chapters 1–9, exactly 2 correct answers. |
| 3 | `3_out_of_bound.json` | 318 | Out-of-bound questions that are not in bucket 1: 66 two-answer + 43 three-answer + 209 one-answer (196 original + 13 moved from bucket 1). |

Not in any bucket: 263 core questions (197 single-answer + 66 three-answer), including the 178 single-answer questions originally excluded as unique longest and the 19 core questions reclassified by width.

## Applied to `index.html`

`window.QUESTIONS` now contains 772 questions: `single` 399, `multi` 55, `excluded` 318.
The 19 reclassified core questions were removed, and the 13 reclassified out-of-bound questions were moved to the excluded group (`excluded: true`, `chapter: 0`, `set: "single"` kept, gist fields kept). The 162 remaining out-of-bound bucket-1 questions stay in the single group (`excluded: false`, `set: "single"`, gist fields kept, chapter stays 10–15 so the UI still labels them "Ngoài phạm vi" in the question meta).

See `summary.json` for per-chapter/difficulty/status breakdowns.
