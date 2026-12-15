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

## ADR-002 — Fractions is one guide with three independently-linkable parts

**Decided.** December 2026. Supersedes the open question of "one document or three".

The argument for three documents was findability: a student who needs to simplify a
fraction should not have to scroll past material on algebra. The argument for one was that
the three parts genuinely build on each other, and splitting duplicates the setup.

We are doing both: **one guide, three parts**, each with its own anchor
(`#simplifying`, `#multiplying-and-dividing`, `#fractions-in-algebra`), its own worked
example, its own common mistakes, and its own practice items tagged by part. A student can
be sent straight to one part, and the quiz can be filtered to one part, without the content
being written three times.

*Why:* findability was the real requirement, and anchors deliver it. Splitting the file was
only ever a proxy for that.

*Revisit if:* the single page gets long enough that a student landing on an anchor still
feels lost. The split is cheap to perform later because the item bank already tags every
item with its part.

---

## ADR-003 — The Socratic quiz is a static interface over a declarative item bank

**Decided.** December 2026. Settles the open question of "structured AI conversation vs
separate interactive interface", for the prototype.

Each question is a data record carrying its prompt, accepted answers, the **specific wrong
answers we expect** and what each one reveals, progressive hints, a variant question with
different numbers, and a fully worked solution. The interface is plain HTML and JavaScript
reading that record.

*Why three reasons:*

1. **Determinism.** A student who is already unsure should not be told something subtly
   wrong. Authored feedback can be checked by a human once and is then correct every time.
2. **It makes the evaluation possible.** Because each wrong answer is mapped to a named
   misconception, the engine can report *which* misconception a cohort kept hitting. A
   free-form conversation produces transcripts, not data.
3. **No infrastructure.** It is a static site. No server, no accounts, no student data
   leaving the browser, and therefore a much shorter conversation about ethics and privacy.

The cost is authoring effort: someone has to anticipate the wrong answers. That is
acceptable, and arguably it *is* the pedagogical work — predicting student errors is what
makes the feedback worth reading.

*Revisit if:* authoring the misconception lists becomes the bottleneck, or students produce
wrong answers we did not anticipate often enough that the fallback hints dominate. A
sensible middle path then is to keep the deterministic engine and use a model offline, at
authoring time, to propose candidate wrong answers for a human to approve.

---

## ADR-004 — One item bank, many renderings

**Decided.** December 2026.

Practice exercises, worked solutions and the Socratic quiz are generated from a single
`items.json` per resource. They are never authored separately.

*Why:* three separately-authored artefacts containing the same arithmetic will disagree
within a quarter, and the disagreement will be found by a student. One source makes that
impossible.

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
