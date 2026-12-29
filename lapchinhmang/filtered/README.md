# INT1433 filtered question sets

Source: current live site `https://thi.drakefamtax.id.vn/` — embedded bank **v2026-12-29.1035** (1035 questions).

## Rules

- **Length** = number of characters in `option.text.strip()`, including spaces.
- **"Not the longest"** = the correct option is not the *unique* longest option. Ties at max length count as "not longest".
- **Out-of-bound** = chapters 10–15 / gist groups (outside core topics 1–9); in the admin API these are `excluded=true`, `chapter=0`.

## Buckets (match the app's 3 groups, 791 total)

| # | File | Count | Rule |
|---|------|-------|------|
| 1 | `1_single_not_longest.json` | 431 | 1 correct answer, correct option not the unique longest. 256 core (ch. 1–9) + 175 out-of-bound. |
| 2 | `2_two_answers.json` | 55 | Core chapters 1–9, exactly 2 correct answers. |
| 3 | `3_out_of_bound.json` | 305 | Out-of-bound questions that are **not** type 1: 66 two-answer + 43 three-answer + 196 one-answer where the correct option is the unique longest. |

Not included: 178 core single-answer questions whose correct option is the unique longest, and 66 core 3-answer questions.

## Applied to `index.html`

`window.QUESTIONS` now contains 791 questions: `single` 431, `multi` 55, `excluded` 305.
The 175 out-of-bound type-1 questions were moved into the single group (`excluded: false`, `set: "single"`, gist fields kept, chapter stays 10–15 so the UI still labels them "Ngoài phạm vi" in the question meta).

See `summary.json` for per-chapter/difficulty/status breakdowns.
