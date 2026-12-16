# The Economist's Toolkit

Short, skill-based resources for students in introductory economics at Northwestern.
A Searle Fellowship project, 2026–27.

> **The question.** What are the small, transferable skills that make economics easier to
> learn, and how can we help students develop them independently?

Students can understand the intuition behind an economic concept and still get stuck on a
problem, because they are uncomfortable with the arithmetic, the graph, or the way the
question is written. Those difficulties are rarely taught explicitly, which means they end up
distributed by prior schooling rather than by ability or effort. This is an attempt to make
them explicit, in pieces small enough to use alone.

## Picking this up

**Read [`docs/CONTEXT.md`](docs/CONTEXT.md) first.** It is a brief for starting cold: what the
project is, where everything lives, what is already settled, what is next, and the conventions
that are easy to break. One read should save re-deriving anything.

## What is here

| Path | What it is |
|---|---|
| `index.html`, `guide.html`, `exercises.html`, `solutions.html`, `quiz.html` | The site |
| `content/<slug>/guide.md` | A concept guide |
| `content/<slug>/items.json` | The item bank: questions, expected wrong answers, hints, solutions |
| `assets/` | Stylesheet, scripts, and vendored copies of `marked` and KaTeX |
| `docs/` | Context brief, project plan, programme requirements, decision log, misconceptions note, authoring guide |
| `portfolio.html`, `eportfolio/` | The Searle ePortfolio — this site is also the fellowship portfolio |

Phase 1 covers **ECON 201 and ECON 202**. Six resources are planned; **Fractions** is drafted.

## How a resource is built

Each skill has a guide (which ends with a few practice questions of its own), a fuller set of
practice exercises, separate worked solutions, and an interactive Socratic quiz. A student
meets these as several short documents rather than one long one.

All of them are generated from a single `items.json` per resource. This is about authoring,
not about what the student sees: they still get the separate documents — what they do not get
is four hand-maintained copies of the same question, three of which will eventually disagree
with the fourth.

The thing that makes the quiz worth having is that **every question carries the specific
wrong answers we expect, and what each one reveals**. A student who answers `7/3` when the
question asked for the opportunity cost in the other direction is not told "incorrect" — they
are told they answered the other direction, and that the two are reciprocals. That takes real
work to author, and it is arguably the pedagogical content of the project.

It also makes the evaluation possible: because each wrong answer maps to a named
misconception, the engine can report which misconceptions a cohort actually hit, rather than
just a score.

See `docs/authoring-a-resource.md` to add one.

## Running it locally

No build step, no dependencies to install.

```bash
python3 -m http.server 8777
```

Then open <http://127.0.0.1:8777/>. Opening the files directly with `file://` will not work,
because the browser blocks the `fetch` calls that load the content.

## Design decisions

Recorded in `docs/decisions.md`, with the reasoning and what would make us revisit each one.
The short version: organise by skill not topic; one item bank, many renderings; a
deterministic quiz engine rather than a live model; and no build step, so the site still
works in five years and can be edited by someone who does not want a toolchain.

## Privacy

The site is static. No account, no sign-in, no analytics, no server. Answers typed into a
quiz stay in the browser and are discarded when the tab closes, unless a student chooses to
download them.

## Licence

Teaching content (`content/`, and the explanatory text on the site) is **CC BY 4.0** — adapt
it freely, for any purpose, just give credit. See `LICENSE-CONTENT.md`.

The code (the pages, `assets/js`, `assets/css`) is **MIT** — see `LICENSE`. The quiz engine is
content-agnostic, so it will run on any item bank in the same format, in any subject.

The ePortfolio is personal fellowship documentation rather than teaching material, and is not
offered under an open licence.
