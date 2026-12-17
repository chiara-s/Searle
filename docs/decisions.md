# Decision log

Short records of decisions that would otherwise be re-argued in three months. Each entry
says what was decided, why, and what would make us revisit it.

---

## ADR-001 — Organise by skill, not by topic

**Decided.** October 2026.

Resources are indexed by the skill they build, not by the course topic they appear in.
"How to calculate a percentage change" is one resource, findable whenever it is needed,
rather than a paragraph inside a week 3 handout.

*Why:* the same small skills recur across micro, macro, finance and econometrics. A
topic-based organisation forces duplication and hides the transferability from students,
which is the thing we most want them to notice.

*Revisit if:* students cannot find resources without a course-shaped entry point. The
mitigation already in place is the "Where will I use this?" course mapping on every guide,
which gives a course-shaped route into a skill-shaped library.

---

## ADR-002 — Fractions is one guide with three parts, and the guide carries its own short practice set

**Decided.** December 2026.

**One source file, three student-facing documents.** `guide.md` is written and maintained as a
single document. It carries invisible markers — `<!--part:simplifying-->` and so on, ending at
`<!--parts-end-->` — and the page can render either the whole thing or exactly one part:

```
guide.html?r=fractions                      the whole guide
guide.html?r=fractions&part=simplifying     just that part
```

A student following a link to one part gets a short document with that part's worked examples,
its common mistakes, its own practice questions, and a link on to the next part. They do not
get a long page scrolled to a position, which is what an anchor would have given them. The
`part` parameter carries through to the exercises, the solutions and the quiz, so "practise
this bit" narrows everything consistently.

We edit one file; students meet three short ones. The full set of twelve questions and the
separate worked-solutions sheet live on their own pages as before.

So a student meets the material as a sequence of small documents: *read a part → try a few →
go and get more practice if you want it*. Nobody is handed twelve questions and a wall of
theory at once.

*Why not three separate guide files:* the argument for splitting was findability for students.
The argument against was maintenance — three files containing related material drift, and the
parts genuinely build on one another. Splitting at render time gives the student benefit
without the maintenance cost, which is the same principle as ADR-004 applied to prose instead
of questions.

*Revisit if:* a part grows big enough to want splitting again. That is cheap: add another
marker. Nothing about the current arrangement has to be undone.

---

## ADR-003 — Authored, deterministic feedback; SocraticTest is the delivery platform

**Decided.** December 2026. Settles "structured AI conversation vs separate interactive
interface".

The quizzes will be delivered through **SocraticTest** (<https://socratictest.com/>), set up
separately. What this decision fixes is not the platform but the *content model*: every
question is a data record carrying its prompt, accepted answers, the **specific wrong answers
we expect** and what each one reveals, progressive hints, a variant with different numbers,
and a fully worked solution.

A working quiz interface over that model is in this repository (`quiz.html`). It exists for
three reasons: to prove the model is complete enough to drive a real quiz, to let us test
question wording before committing it to a platform, and so there is a fallback that needs no
account and no third party.

*Why authored feedback rather than a live model:*

1. **Determinism.** A student who is already unsure should not be told something subtly wrong.
   Authored feedback is checked once by a human and is then correct every time.
2. **It makes the evaluation possible.** Because each wrong answer maps to a named
   misconception, we can report *which* misconception a cohort kept hitting. A free-form
   conversation produces transcripts, not data.
3. **Portability.** The item bank is plain data, so it can be exported to SocraticTest, to a
   printed sheet, or to whatever replaces either.

The cost is authoring effort: someone has to anticipate the wrong answers. That is acceptable,
and arguably it *is* the pedagogical work — predicting student errors is what makes the
feedback worth reading.

*Open:* the export from `items.json` into SocraticTest's import format. Not needed until the
platform is set up.

*Revisit if:* authoring the misconception lists becomes the bottleneck. A sensible middle path
is to keep authored feedback and use a model offline, at authoring time, to propose candidate
wrong answers for a human to approve.

---

## ADR-004 — One source, many documents

**Decided.** December 2026.

The practice exercises, the worked solutions, the guide's short practice set and the Socratic
quiz are all generated from a single `items.json` per resource.

This is about *authoring*, not about what the student sees. The student still gets several
small separate documents, which is the point — see ADR-002. What they do not get is four
hand-maintained copies of the same question.

The failure this prevents is concrete. Suppose question 7's answer has a slip, and it is fixed
in the solutions sheet. Unless somebody remembers, the same slip stays in the quiz, in the
printable sheet and in the guide. Nobody notices, because nobody re-reads all four. A student
notices, concludes the materials cannot be trusted, and stops using them. One source makes
that impossible: fix it once and every document is right.

*Revisit if:* never, probably. If the format becomes awkward, change the format, not the
principle.

---

## ADR-005 — No build step

**Decided.** December 2026.

The site is plain HTML, CSS and JavaScript. Guides are authored in Markdown and rendered in
the browser. `marked` and KaTeX are vendored into `assets/lib/` rather than loaded from a CDN.

*Why:* the site must still work in five years, and must be editable by someone who does not
want to install a toolchain. Vendoring means no CDN outage, no version drift, and the
repository is self-contained. GitHub Pages serves it as-is.

*Revisit if:* the number of resources makes hand-maintained index pages tedious. At that
point generate the indexes with a small script, and keep everything else static.

---

## ADR-006 — CC BY 4.0 for the teaching material, MIT for the code

**Decided.** December 2026.

Teaching content under Creative Commons Attribution 4.0; the site and quiz engine under MIT.
Both allow adaptation and commercial use; CC BY requires credit.

*Why:* another instructor should be able to take a guide, swap the examples for their own
course and use it, without asking permission first. Credit matters; a permission bottleneck
does not help anyone.

*Note:* the ePortfolio is personal fellowship documentation, not teaching material, and is
excluded from the open licence.

---

## ADR-007 — Evaluation and IRB are parked until the framework is tested

**Decided.** December 2026.

No data is being collected from students at this stage. The immediate need is to test whether
the format works at all, which does not require a study.

*What this defers:* the evaluation design, and the IRB application that has to precede any
data collection intended for publication.

*What it does not defer:* the item bank already records which misconception each wrong answer
triggers, so the instrumentation exists whenever we decide to use it. Nothing about the
current build forecloses a study later.

*Revisit:* before any student work is collected, and in good time before the spring deadlines
if the project is to become a SoTL publication. Approval has to precede collection, not follow
it.

---

## ADR-008 — "Nuggets" for students, "skills" in the documents

**Decided.** December 2026. Mentor's suggestion.

Students meet the individual resources as **nuggets**: the site, the navigation and the guide
copy all use that word. The project plan, the decision log, the authoring guide and the
`skill` field in every item bank keep saying **skill**.

*Why both:* the two words are doing different jobs, and collapsing them would cost us one of
them.

"Nugget" is for students. It is warm, it is small, and it carries no implication that you ought
to have known this already — which matters a great deal for material that must never read as
remedial. It also sets the right expectation about size: nobody thinks a nugget is a meal.

"Skill" is the argument. ADR-001 is *organise by skill, not by topic*, and that sentence is the
justification for the whole structure — it is why one resource can serve ECON 201, 202, 281 and
310 at once, and it is what we will say to colleagues, in the talk, and in anything written up.
"Organised by nugget rather than topic" means nothing. So the claim keeps its vocabulary.

The two meet cleanly on the site: *each nugget is about a skill rather than a topic*. The unit
has one name, what it teaches has another, and neither is strained.

*Revisit if:* students find the name off-putting rather than disarming. Their reaction is worth
collecting when the materials are first used — a name that lands badly with the people it was
chosen for is not worth defending.

---

## ADR-009 — PPFs live inside the trade-offs nugget, not beside it

**Decided.** December 2026. Supersedes the plan's separate "PPFs" resource.

The nugget formerly called *Opportunity cost* is now **Trade-offs and opportunity cost**, with
four parts: the next-best alternative, which costs count, putting a number on it, and the whole
frontier. There is no standalone PPF nugget.

*Why not split them.* The original proposal was to split by *who* is choosing — one nugget for
individual trade-offs, one for society's. That is a topic split, and ADR-001 says we organise by
skill. The skill is identical on both sides: work out what was given up, net off what was
avoided, express it as a ratio. Splitting by scale would teach that skill twice and leave a
student meeting it again as though it were new.

*What the frontier adds that is genuinely its own:* where a point sits (on, inside, outside),
the difference between attainable and efficient, that **the opportunity cost of moving to the
frontier is zero**, and why a frontier bows. None of that is a repeat of parts 1 to 3, which is
exactly why it earns a part rather than a nugget.

*What we kept from the original idea.* The scale thread. Parts 1 and 2 are one person choosing;
parts 3 and 4 are a workshop, a region, an economy. The guide says so explicitly, because
noticing it is the same question at different scales is worth more than either half alone.

*On the name.* "Trade-offs" leads, because it is the warm word and the one a student will use
unprompted. "Opportunity cost" stays in the title, because it is the term that appears in every
exam and every textbook, and a nugget nobody can find by searching for it is not doing its job.

*Revisit if:* the nugget gets long enough that four parts feels like a course rather than a
nugget. The split would then be along part 3/4 — the ratio and the frontier — not along
individual versus society.
