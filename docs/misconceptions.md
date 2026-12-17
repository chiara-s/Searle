# Where the misconceptions come from

Every question in an item bank carries the specific wrong answers we expect and what each one
reveals. That list is the pedagogical content of this project, so it is worth being honest about
where it came from.

**It was not, originally, grounded in anything.** The first version of the fractions bank was
written from reasoning about what a confused student would plausibly type, plus one example from
a mentor conversation. That is a reasonable way to draft and a bad way to finish, particularly
for a project whose stated goal is evidence-based practice.

This document is the retrofit. Each misconception now carries a `research` key pointing into the
`research` block of `items.json`, and each entry is labelled with how well supported it is.

## The labels

| Label | Means |
|---|---|
| `documented` | A named error in the research literature, with a traceable source |
| `thin` | Widely reported by teachers, but without systematic data behind it |
| `general` | Sits inside a documented body of work, but no specific study was traced for this item |
| `practice` | Not a research finding. A slip we catch because it is common and cheap to catch |

Current fractions bank: 31 misconceptions across 12 questions — 14 `documented`, 1 `thin`,
1 `general`, 15 `practice`.

That last number is not a failure. Roughly half of what trips a student is not a misconception
at all, it is an unfinished answer or a mis-ordered step, and the right response to those is to
say so plainly rather than imply the student has misunderstood something deep. But it does mean
only about **half the bank is evidence-based in any defensible sense**, and that is the honest
figure to use when describing this project.

## The documented ones

### Illegal cancellation

Cancelling across a sum instead of cancelling a shared factor: treating $\frac{x+2}{2}$ as $x$.
One of the most frequently recorded algebra errors — a study of grade-11 students found it
accounted for roughly half of all errors recorded. Usually read as over-generalising the
distributive law: the student has a pattern that works for products and applies it to sums.

This is the one worth most attention, because it looks exactly like a legitimate move. The guide
teaches a specific defence — substitute a small number and check — rather than just stating the
rule.

*Used by:* `fr-e4` (cancelled-letter), `fr-h2` (cancelled-term, distribute).

### Natural number bias

Carrying whole-number rules across to fractions, treating a fraction as two separate numbers
rather than one quantity. The term comes from Ni and Zhou (2005); also called whole number bias.
It shows up here as adding numerators and denominators, subtracting instead of dividing, and
comparing fractions by their parts.

Worth knowing: it persists into adulthood. Adults judge fractions by their whole-number parts
first and only integrate them into a single magnitude when that fails. So this is not a
school-level deficiency that university students should have outgrown, and the materials should
not be written as though it were.

*Used by:* `fr-e1` (subtract), `fr-e4` (subtracted), `fr-m2` (added), `fr-m3` (added-denoms),
`fr-h3` (same).

### Division makes smaller

Fischbein, Deri, Nello and Marino (1985), *Journal for Research in Mathematics Education* 16(1),
3–17. Division is intuitively modelled as sharing out, so dividing by a number below 1 violates
the model, and students reach for multiplication instead.

This is why the guide's sanity check — "dividing by anything below 1 makes it bigger" — is in the
guide at all. It is not a trick, it is a direct counter to a known intuitive model.

*Used by:* `fr-e3` (multiplied).

### Slope-height confusion

Reading a point's height off a graph instead of its rate of change. Leinhardt, Zaslavsky and
Stein (1990), *Review of Educational Research* 60(1), 1–64. Later work reports it in college
populations, not only school ones.

In economics this is expensive, because opportunity cost *is* a slope. A student who reads
levels instead of changes gets a plausible-looking number from the wrong operation.

*Used by:* `fr-m4` (intercept), `fr-h1` (levels), `fr-h4` (accepted).

### Opportunity cost named in the wrong direction

Ferraro and Taylor (2005), *B.E. Journal of Economic Analysis & Policy*, found PhD economists
performed poorly on a textbook opportunity cost question. The paper has been criticised — Potter
and Sanders (2012) argue the question does not measure what it claims, and Polley (2015) argues
the difficulty is confusion over units rather than the concept.

The criticism is the useful part here. If units and direction are what make the question hard,
then direction is the thing to drill, which is exactly what these items do: ask for the cost of
A in B, offer the reciprocal as the tempting wrong answer, and make the feedback name the
direction rather than the arithmetic.

*Used by:* `fr-m1` (reciprocal), `fr-h1` (reciprocal).

## The weak one, flagged

### Absolute advantage mistaken for comparative advantage

Labelled `thin` deliberately. It is reported everywhere in teaching practice — a Stanford
diagnostic reports the pattern in classes of 400–500 — but without systematic data. Self and
Becker (CESifo WP 5238) find students compute comparative advantage correctly and then misapply
it, which is related but not the same error.

So `fr-h3` is built on a hypothesis rather than a finding. Which makes it one of the more
interesting items in the bank: because the engine records which misconception each wrong answer
triggered, a cohort working through it would produce exactly the data that is missing.

## What to do with this

1. **When describing the project**, say half the bank is literature-grounded and half is
   practice-informed. Do not round that up.
2. **When writing a new resource**, check the catalogue in `items.json` before inventing a
   misconception. Several of these recur across skills — natural number bias and slope-height
   confusion will both turn up again in percentages, PPFs and graphs.
3. **When a student produces a wrong answer we did not anticipate often enough** that the
   fallback hint keeps firing, that is data. Add it, and label it `practice` honestly.

## Reading list, if this gets written up

- Fischbein, Deri, Nello & Marino (1985), *JRME* 16(1), 3–17 — intuitive models of multiplication and division
- Leinhardt, Zaslavsky & Stein (1990), *Review of Educational Research* 60(1), 1–64 — functions, graphs and graphing
- Ni & Zhou (2005) — whole number bias in rational number learning
- Ferraro & Taylor (2005), *B.E. JEAP* — opportunity cost among economists; and the Potter & Sanders (2012) and Polley (2015) replies
- Self & Becker, CESifo WP 5238 — teaching and learning alternatives to comparative advantage

---

## Added later: percentages, and a gap worth noticing

Two entries came out of the percentages nugget.

**Adding successive percentages instead of compounding** is `documented`. It belongs to the
over-use-of-linearity family — applying an additive rule where the process is multiplicative —
which Van Dooren, De Bock, Janssens and Verschaffel catalogue in *The linear imperative* (JRME
39(3), 2008). The paper surveys the phenomenon rather than testing this exact item, and the
entry says so.

**Confusing percentage points with per cent** is labelled `general`, and the reason is worth
recording. Searching the education literature turned up plenty of practitioner guidance —
data-journalism style guides, curriculum notes, teaching modules — and no research-grade study
of this specific confusion.

That is surprising. It is consequential well outside the classroom: it shows up in reporting on
unemployment, interest rates, vaccination coverage and poverty, and the slip almost always runs
in the direction that makes a change sound smaller. If it really is under-studied, then a cohort
working through `points-versus-per-cent` would produce exactly the data that is missing — which
makes it the second item in this collection, alongside absolute-versus-comparative advantage,
where the project could contribute a finding rather than just apply one.

Both are flagged in `content/research.json` so the claim stays honest either way.
