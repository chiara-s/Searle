# Economics Skills Resources — Searle Fellowship

**Working document.** Last updated: December 2026. Supersedes the October 2026 plan and
the "v2" revision made after mentor feedback.

Status conventions used throughout: **Proposed** (agreed in principle, not written),
**Drafting** (being written now), **Draft complete** (written, not yet used with students),
**Piloted** (used with students), **Revised** (updated after student feedback).
Nothing is described as finished before it has been used.

---

## 1. The central question

> What are the small, transferable skills that make economics easier to learn, and how can
> we help students develop them independently?

Students can understand the intuition behind an economic concept and still get stuck on a
problem, because they are uncomfortable with the arithmetic, the graph, or the way the
question is written. If a student has to stop and think hard about what a percentage change
is, they have very little attention left for what an elasticity means.

The idea is to identify those underlying skills and write short resources students can use
on their own: in their first economics course, while deciding whether to major or minor, or
while preparing for something more quantitative. The skills should be useful outside
economics too.

## 2. Why this is the project, not a different one

The resources are organised **by skill, not by topic**. "How to calculate a percentage
change" is needed in macro, in micro, in finance and in econometrics, so it should be one
resource a student can find whenever they need it — not a paragraph buried in a week 3
handout. "How to read a graph" should teach something more general than reading a supply
and demand diagram.

Two constraints we have agreed on:

- **This is not remedial mathematics.** Some students manipulate equations easily but
  struggle to interpret them. Others have good economic intuition and little numerical
  confidence. Others can follow a worked example but cannot start an unfamiliar question.
  The collection has to serve all three, and must never be framed as catch-up.
- **Fluency, not procedure.** The point is that a student sees `8/3 × 3/8` and recognises
  reciprocals, rather than converting to decimals and grinding it out. Knowing the procedure
  is not the same as being fluent, and only fluency frees up attention for the economics.

## 3. What each resource contains

Four components per skill:

| Component | What it is |
|---|---|
| Concept guide | Intuition, technique, two worked examples per part, common mistakes, key takeaways — and a short practice set of its own, so the student can check they have it before moving on. 10–15 minutes. |
| Practice exercises | The full set: easy, medium and hard, on its own page. |
| Worked solutions | Separate. Every question, including the easy ones, worked in full. |
| Socratic quiz | Interactive, delivered through SocraticTest. The student attempts first; feedback responds to the specific mistake. |

The student meets this as a sequence of small documents, not one long one: read a part, try a
few questions, go and get more practice if you want it. The guide format follows the house
style already used in the behavioural economics guides — several worked examples with
numbered steps, a key-takeaways section, a reference block of rules, and practice questions
with solutions kept separately.

Guide template:

1. Introduction — why this matters, with a concrete example of the cost of not having it
2. Key topics — a numbered list of what the guide covers
3. For each part: the intuition, the technique as numbered steps, **two worked examples** with
   `**Question:**` / `**Setting up the problem:**` / `**Step 1:**` structure, and common mistakes
4. Useful rules — a reference block to come back to
5. Key takeaways — numbered, each with an `E.g.,` that makes it concrete
6. Where will I use this? — a table mapping to ECON 201, 202, 281, 310 and life outside economics
7. Practice questions — a few, with solutions that reveal on click

Two worked examples per part rather than one: the first shows the technique, the second shows
it somewhere the student would not have expected it.

### Difficulty levels

| Level | What the student should demonstrate |
|---|---|
| Easy | Apply one technique correctly, and understand why it works |
| Medium | Combine techniques, or apply one in a familiar economic context |
| Hard | Work through an unfamiliar problem: decide which method to use, and interpret the result |

### Socratic quiz principles

- The student must attempt an answer before receiving any help.
- Feedback depends on the mistake made, not just on being wrong.
- Hints become progressively more explicit.
- The student can retry after feedback.
- Questions move gradually further from the worked example.
- The last question tests whether the skill transfers to a new context.

The aim is not to tell students whether they are right. It is to help them notice and
correct their own misconceptions.

## 4. Phase 1 scope

Restricted to **ECON 201 and ECON 202**. A narrower audience makes the pilot coherent, and
the published course descriptions make algebra, graphing, scarcity, choice and economic
reasoning the natural starting points. The wider catalogue in §7 is kept for later phases,
not deleted.

| Priority | Resource | What to emphasise | Status |
|---|---|---|---|
| 1 | Fractions | Simplify before calculating; cancel factors; reciprocals; avoid unnecessary decimals | Draft complete |
| 2 | Trade-offs and opportunity cost | What is actually given up; which costs count; the ratio; the whole frontier | Draft complete |
| 3 | Comparative advantage | Computing opportunity costs; absolute vs comparative; gains from trade | Draft complete |
| 4 | Percentages | Quick calculation; percentage change; percentage points | Draft complete |
| 5 | Graphs and slopes | Interpreting relationships, not memorising diagrams | Proposed |

PPFs were originally a separate resource and are now part 4 of the trade-offs nugget: the skill
is the same one, and splitting by scale would have taught it twice. See ADR-009.

Resources 2 and 3 are a **connected sequence**: opportunity cost is the idea, the frontier is
where you see it, comparative advantage is what you do with it. Fractions sits underneath both,
because all of it ends in a ratio.

## 5. Open decisions

| # | Decision | Status |
|---|---|---|
| 1 | Fractions as one document or three short guides | Settled — ADR-002 |
| 2 | How the Socratic quizzes are delivered | Settled — SocraticTest, ADR-003 |
| 3 | Licence | Settled — CC BY 4.0 content, MIT code, ADR-006 |
| 4 | Public venue for sharing the project | Settled — Searle is sponsoring the talk |
| 5 | Evaluation design and IRB | Parked until the framework is tested — ADR-007 |
| 6 | Whether every skill must follow exactly the same format | Open |
| 7 | Where students find the resources, and how they are pointed at them | Open |
| 8 | Whether to distinguish essential from advanced skills in the catalogue | Open |
| 9 | Exporting `items.json` into SocraticTest's import format | Open, not yet needed |

## 6. Evaluation

**Parked for now.** No student data is being collected at this stage; the immediate job is to
find out whether the format works. The IRB application will be made before any collection, and
has to precede it rather than follow it. See ADR-007.

The instrumentation already exists, which is the part that would have been expensive to
retrofit: every wrong answer maps to a named misconception, so a study can be run later
without rewriting the materials.

When we come back to it, what an evaluation could look at:

- Whether students find the material understandable and useful.
- Whether they can solve problems immediately after using a resource.
- Whether they retain the skill after a delay.
- Whether they can transfer it to an unfamiliar question.
- Whether guided Socratic practice beats conventional exercises.
- Which skills students report as hardest.

One distinctive angle worth keeping: measure not only whether students get answers right,
but whether they get better at **identifying and correcting their own mistakes**. The quiz
engine logs which misconception each wrong answer triggered, so this is measurable rather
than merely assertable.

The design depends on how students access the resources and how many take part. If any of
this is to be published as SoTL, the human-subjects question has to be settled before data
is collected, not after.

## 7. Full skill catalogue (later phases)

Retained from the October plan. Course associations are provisional.

### A. Quantitative skills

| Skill | Resource | Courses |
|---|---|---|
| Mental arithmetic | Multiplication, division and estimation without a calculator | 201, 202 |
| Percentages | Computing percentages quickly | 201, 202 |
| Percentage changes | Calculating and interpreting relative changes | 201, 202, 281 |
| Percentage points | Distinguishing percentages from percentage-point changes | 201, 281 |
| Ratios and proportions | Working with fractions, ratios and relative quantities | 202 |
| Weighted averages | Calculating and interpreting weighted means | 201, 281 |
| Rearranging equations | Isolating unknown variables | 202, 310 |
| Simultaneous equations | Solving by substitution and elimination | 202, 310 |
| Translating words into equations | Expressing economic relationships mathematically | 202, 310 |
| Graphs and axes | Reading and interpreting graphs | 201, 202 |
| Slopes and intercepts | Calculating and interpreting slopes | 201, 202, 281 |
| Movements and shifts | Changes along a relationship vs changes in the relationship | 201, 202 |
| Areas under curves | Calculating and interpreting areas | 202, 310 |
| Average and marginal | Totals, averages and marginal values | 202, 310 |
| Optimization | Maxima, minima and first-order conditions | 310 |

### B. Economic reasoning

| Skill | Resource | Courses |
|---|---|---|
| Opportunity cost | Identifying the next-best alternative | 201, 202 |
| Sunk costs | Which costs should affect a decision | 202 |
| Marginal thinking | Costs and benefits of an additional unit | 202, 310 |
| Incentives | How behaviour responds to changing incentives | 201, 202 |
| Constraints | How resources limit feasible choices | 202, 310 |
| Comparative statics | How outcomes change when a condition changes | 201, 202, 310 |
| Ceteris paribus | The role of holding other variables constant | 201, 202 |
| Positive and normative | Factual claims vs value judgments | 201, 202 |
| Models and assumptions | Why economists simplify, and when it matters | All |

### C. Understanding evidence and uncertainty

| Skill | Resource | Courses |
|---|---|---|
| Expected values | Evaluating uncertain outcomes | 202, 281 |
| Conditional probability | Probabilities given additional information | 281 |
| Bayesian reasoning | Updating beliefs using new evidence | 281, behavioural |
| Averages and distributions | Means, medians and dispersion | 201, 281 |
| Correlation and causation | Associations vs causal relationships | 281 |
| Selection bias | How samples distort conclusions | 281 |
| Experiments | Randomization and causal identification | 281 |
| Nominal and real | Money values vs purchasing power | 201 |
| Growth rates | Growth, and changes in growth | 201 |
| Stocks and flows | Point-in-time vs over-a-period quantities | 201 |

### D. Problem-solving and communication

| Skill | Resource | Courses |
|---|---|---|
| Approaching unfamiliar questions | What is known, unknown and required | All |
| Checking answers | Units, substitution and intuition | All |
| Choosing a representation | Graph, equation, table or explanation | All |
| Counterexamples | Testing whether a general claim is true | All |
| Necessary and sufficient | The logical structure of arguments | All |
| Explaining a mechanism | Moving from what happens to why | All |
| True/False/Uncertain | Making and justifying precise claims | 201, 202 |
| Interpreting results | What a calculation means, in words | All |
| Reading research | Questions, methods and conclusions | 281+ |

## 8. Current status

Done:

- Central question defined.
- Skill catalogue drafted (above).
- Skill-based rather than topic-based approach agreed.
- Four components per resource agreed.
- Phase 1 narrowed to ECON 201/202 after mentor feedback.
- Three difficulty levels with full worked solutions agreed.
- Repository and public site created, and the site doubles as the ePortfolio.
- Quiz engine prototyped on the fractions item bank; SocraticTest chosen for delivery.
- Licence settled: CC BY 4.0 for content, MIT for code.
- Public venue settled: Searle is sponsoring the talk.

Next:

- Set up SocraticTest and work out the export from `items.json`.
- Build opportunity cost → PPF → comparative advantage as a sequence.
- Use the fractions resource with students and find out whether the format holds.
- Decide how students are pointed at the resources.
- Come back to the evaluation design and the IRB application before collecting anything.
