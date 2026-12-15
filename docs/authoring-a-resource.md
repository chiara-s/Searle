# How to add a resource

Everything a resource needs lives in `content/<slug>/`. There is no build step: add the
files, add the slug to the list in `index.html`, and it is live.

```
content/<slug>/
  guide.md      the concept guide
  items.json    the questions — drives exercises, solutions and the quiz
```

## 1. The guide

Plain Markdown. Maths goes in `$ ... $` for inline and `$$ ... $$` for display, and is
rendered by KaTeX.

Follow the seven-section template, with anchors for each part so a student can be sent
straight to the bit they need:

```markdown
# <Title>

**About N minutes.** For ECON 201 and ECON 202. No prerequisites.

## Why should you care?       <- a concrete reason, 2–3 sentences
<a id="part-one"></a>
## Part 1 — <name>
### The intuition             <- one short paragraph, no jargon
### The technique             <- 1–3 steps
### Let's work through an example
### Common mistakes           <- one or two genuinely tempting errors
## Where will I use this?     <- a table mapping to courses
```

On voice: write the way you would explain it at a board. Say why the thing matters before
saying what it is. Prefer a real number to a general rule. Never imply the student should
already have known this.

## 2. The item bank

`items.json` is the single source for the practice exercises, the worked solutions and the
quiz. Never write those three separately — they will drift, and a student will find the
disagreement.

```jsonc
{
  "slug": "fractions",
  "title": "Fractions",
  "parts":  [ { "id": "simplifying", "title": "Simplifying" } ],
  "items": [{
    "id": "fr-e1",
    "level": "easy",                  // easy | medium | hard
    "part": "simplifying",            // must match a parts[].id
    "skill": "Cancelling common factors",
    "prompt": "Simplify $\\dfrac{84}{36}$ as far as it will go.",
    "answerType": "fraction",         // fraction | number | choice | text
    "options": ["..."],               // choice questions only
    "accept": ["7/3"],                // first entry is the canonical form

    "acceptWithNote": [               // right value, form worth a comment
      { "match": ["2.33", "2.333"], "note": "That is the right number, but ..." }
    ],

    "misconceptions": [               // the heart of it — see below
      { "id": "partial",
        "label": "Stopped simplifying too early",
        "match": ["42/18", "21/9"],
        "feedback": "Good — you are going the right way. But ..." }
    ],

    "hints": ["...", "...", "..."],   // progressively more explicit
    "solution": "Markdown, every step shown",
    "variant": { "prompt": "...", "accept": ["5/3"], "solution": "..." }
  }]
}
```

### Writing the misconceptions

Before inventing one, read `docs/misconceptions.md` and check the `research` block already in
`items.json`. Several of these errors recur across skills, and reusing the existing entry keeps
the evidence base honest and the feedback consistent. Each misconception carries a `research`
key; if yours is genuinely new, add an entry and label it honestly — `documented`, `thin`,
`general` or `practice`.


This is the part that takes the time, and it is the part that makes the resource worth
having. For each question, ask: **what will a student who gets this wrong actually type?**
Not every possible wrong answer — the two or three that come from a specific, nameable piece
of muddled thinking.

Three rules that have worked so far:

1. **Name the thinking, not the error.** "Answered the other direction" tells a student what
   they did. "Incorrect" tells them nothing they did not know.
2. **Concede what was right first.** Most wrong answers contain real progress. Saying so is
   honest and it keeps the student working.
3. **Point, do not solve.** The feedback should make the next attempt possible, not
   unnecessary. The worked solution is there for when that fails.

Answers are matched after normalisation (case, spaces, `$`, trailing punctuation, the words
"unit", "units", "of"), so `7/3`, `7 / 3` and `7/3 units` all match `7/3`. A numerically
equal answer in an unexpected form is accepted with a note about simplifying, so there is no
need to enumerate every equivalent fraction.

### Hints

Three is usually right. The first points at where to look, the second does part of the work,
the third leaves only the arithmetic. A student must attempt an answer before the first hint
unlocks — that is enforced by the engine, not by convention.

## 3. Register it

Add an entry to the `RESOURCES` array at the bottom of `index.html` and set `ready: true`.

## 4. Check it

```bash
python3 -m http.server 8777
```

Then open <http://127.0.0.1:8777/>. Work through the quiz once, getting things deliberately
wrong, and check that each misconception fires and reads well.

## When you change the CSS or JavaScript

The pages link assets with a version query, `assets/css/site.css?v=20261215c`. Bump that
string in every HTML file when you change a stylesheet or a script, otherwise returning
visitors keep the copy their browser already has:

```bash
sed -i '' 's/?v=20261215c/?v=20261216a/g' *.html     # macOS
```

GitHub Pages sets a short cache lifetime, so this mostly matters for people who had the page
open recently — which, while you are working on it, is you.
