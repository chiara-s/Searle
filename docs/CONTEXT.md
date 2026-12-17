# Start here

A brief for picking this project up cold — a new session, a new collaborator, or me in March
having forgotten all of it. Read this first and you should not need to re-derive anything.

Last updated: 16 December 2026.

---

## What this is

**The Economist's Toolkit** — short, skill-based resources for students in introductory
economics at Northwestern. A Searle Fellows Program project, 2026–27 cohort.

> **The central question.** What are the small, transferable skills that make economics easier
> to learn, and how can we help students develop them independently?

Students can follow the intuition behind an economic concept and still get stuck on the
arithmetic, the graph, or the wording. Those difficulties are rarely taught explicitly, so they
end up distributed by prior schooling rather than by ability. The project makes them explicit,
in pieces small enough to use alone.

- **Live site:** <https://chiara-s.github.io/Searle/>
- **Repository:** <https://github.com/chiara-s/Searle> (public, Pages from `main`, root)
- **Working copy in a cloud session:** `/home/user/economists-toolkit`

## Where everything is

| Path | What it holds |
|---|---|
| `index.html` | Landing page, student-facing. The `RESOURCES` array at the bottom is the resource registry |
| `guide.html` · `exercises.html` · `solutions.html` · `quiz.html` | The four student views, all driven by `?r=<slug>` and optionally `&part=<id>` |
| `portfolio.html` | The Searle ePortfolio. **This page is the portfolio**; the site around it is the project |
| `about.html` | Short account of how the resources are built |
| `content/<slug>/guide.md` | One guide per resource, Markdown, with `<!--part:id-->` markers |
| `content/<slug>/items.json` | The item bank: questions, wrong answers, hints, solutions, vocabulary, research |
| `assets/js/common.js` | Markdown + KaTeX rendering, answer judging, term definitions, theme toggle |
| `assets/js/guide.js` · `exercises.js` · `quiz.js` | The page controllers |
| `assets/lib/` | Vendored `marked` and KaTeX. Never loaded from a CDN |
| `docs/` | Project plan, Searle requirements, decision log, misconceptions note, authoring guide, this file |
| `tools/check-variety.py` | Checks a resource for repeated examples |
| `eportfolio/` | Source material behind `portfolio.html` |

## The five things that matter most

1. **One source, many documents.** Exercises, solutions, the guide's short practice set and the
   quiz are all generated from a single `items.json`. Never author them separately — three
   hand-maintained copies of the same question will disagree within a quarter and a student will
   find it. Same principle applies to prose: `guide.md` is one file that renders either whole or
   one part at a time.

2. **Misconceptions are the content.** Every question carries the specific wrong answers we
   expect and what each reveals. This is what makes the feedback worth reading, and it is what
   makes evaluation possible later — each wrong answer maps to a named misconception, so a cohort
   produces data rather than transcripts. Authoring these is the slow part and it is the point.

3. **Be honest about the evidence.** 31 misconceptions: 14 traced to the literature, 15 are
   things we see in marking, 2 in between. Say "about half" when describing the project. Never
   round up, and never add a citation that has not been checked against a primary listing.

4. **No build step.** Plain HTML, CSS and JS. The site must still work in five years and be
   editable by someone who does not want a toolchain.

5. **Examples must not repeat.** A practice question that reuses a guide example's numbers tests
   recall, not transfer — and it produces flattering data. This has already gone wrong once.

## Conventions that are easy to break

- **Bump the asset version** when changing CSS or JS: `site.css?v=20261215c` appears in every
  HTML file. Otherwise returning browsers serve the old copy, and the fix looks like it failed.
- **Register a new resource** in the `RESOURCES` array at the bottom of `index.html`.
- **Run the variety check** before committing a resource:
  `python3 tools/check-variety.py content/<slug>`. Declare `commonWords` in the bank for words
  the whole nugget shares (e.g. "opportunity", "frontier"), or they read as repetition.
- **Write item banks as a Python script, carefully.** `\u00a3` inside a Python *raw* string stays
  literal and lands in the JSON as text. Check for stray `\u` sequences after generating.
- **Serve over http to test** — `python3 -m http.server 8777`. Opening the files from disk
  breaks the `fetch` calls that load content.
- **Vocabulary (ADR-008).** Students see **nuggets**; the documents say **skills**. The site,
  navigation and guide copy use "nugget" for the unit; the project plan, decision log, authoring
  guide and the `skill` field in each item bank keep "skill", because *organise by skill, not by
  topic* is the claim that justifies the structure. On the site they meet as "each nugget is
  about a skill rather than a topic".
- **Voice:** first person, direct, dry where it lands, opinions stated as opinions. Not balanced
  and bloodless. The behavioural economics guides in the original uploads are the style
  reference; the teaching statement is the voice reference.

## Settled, do not re-argue

Full reasoning in `docs/decisions.md`.

| | Decision |
|---|---|
| ADR-001 | Organise by skill, not by topic |
| ADR-002 | One guide file, rendered as three student-facing documents |
| ADR-003 | Authored deterministic feedback; **SocraticTest** is the delivery platform |
| ADR-004 | One source, many documents |
| ADR-005 | No build step |
| ADR-006 | CC BY 4.0 for content, MIT for code |
| ADR-007 | Evaluation and IRB parked until the framework is tested |
| ADR-008 | "Nuggets" for students, "skills" in the documents |
| ADR-009 | PPFs live inside the trade-offs nugget, not beside it |

Also settled outside the ADRs: the public venue is a Searle-sponsored talk, so nothing to
arrange; the repository is public and the teaching statement is published as written.

## Where the work stands

**Done.** Site and repository. **Four nuggets complete**: *Fractions* (3 parts, 12 questions),
*Trade-offs and opportunity cost* (4 parts, 15 questions, PPFs folded in as part 4 — ADR-009),
*Comparative advantage* (3 parts, 12 questions) and *Percentages* (3 parts, 12 questions). The
first three are a deliberate chain: fractions gives the ratios, trade-offs gives the opportunity
costs, comparative advantage compares two of them. Percentages sits alongside fractions as the
other arithmetic foundation.

The shared catalogue at `content/research.json` holds 26 entries: 8 documented, 1 thin, 7
general, 10 practice, with 9 carrying citations. Each has full worked solutions, a Socratic
quiz, key-term definitions and vocabulary boxes. The ePortfolio is structured around its four
required components.

A homepage hero exists but is **not live**: a brick Tower Bridge that comes apart and goes back
together, on branch `claude/brick-hero`, previewable at `/preview/brick-hero.html`. The
component and preview are on `main`; the homepage change is not.

The misconception catalogue is **shared**, at `content/research.json` — 16 entries, loaded by
every nugget and merged with any local additions. Opportunity cost reuses six entries that
fractions introduced, which is the catalogue doing the job the curation notes claim for it.
Add new entries there, not in a nugget's own file.

**Next, roughly in order.**

1. **Graphs and slopes** — the last of phase 1.
2. **SocraticTest** is being set up in January at the earliest. Then write the export from
   `items.json` into its import format.
3. **Percentages** and **graphs and slopes** complete phase 1.
4. **Use fractions with students** and find out whether the format holds.
5. **Evaluation design and IRB** before collecting anything (see ADR-007).

**Open questions.** Whether every skill must follow the same format; how students are pointed at
the resources; whether to split essential from advanced skills in the catalogue; a canonical
citation for illegal cancellation, which currently carries three items on the weakest of the
seven references.

## Working on this with Claude

See `docs/claude-project-instructions.md` for how to set up a Claude Project and what to put in
its instructions. Short version: point it at this file first, and keep this file true.

## Dates

| Date | |
|---|---|
| 11 Feb 2027 | Winter Dinner |
| 18 Mar 2027 | Teaching Salon |
| 23 Apr 2027 | Spring Retreat — project lightning talk |
| ~19 May 2027 | ePortfolio due (gates the certificate) |
| 27 May 2027 | Ceremony |

## If GitHub is not attached in a new session

A cloud session needs the repository attached before it can push. If `gh auth status` complains
but `gh api repos/chiara-s/Searle` works, the API route is fine and only the attach is missing.
Ask for `chiara-s/Searle` to be added to the session, then clone or use the existing working
copy. Pages cannot be enabled through the proxy — that is done in Settings → Pages by hand, and
it is already on.
