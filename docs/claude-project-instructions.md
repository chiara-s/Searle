# Setting up a Claude Project for this work

A Claude Project is created in the Claude app, not by Claude — there is no tool for it. Three
steps, then the text to paste.

1. In the Claude sidebar, click **Projects**, then **New project**. Name it
   *Searle Fellowship — The Economist's Toolkit*.
2. Open **Project knowledge** (or *Add content*) and add this repository's URL, or upload
   `docs/CONTEXT.md`, `docs/decisions.md` and `docs/misconceptions.md`.
3. Paste the block below into the project's **custom instructions**.

Then start each new conversation inside the project. Nothing below needs saying again.

---

## Paste this into the project instructions

> This project is **The Economist's Toolkit**, a Searle Fellows Program (2026–27) learning and
> teaching project at Northwestern: short, skill-based resources for students in introductory
> economics.
>
> Repository: https://github.com/chiara-s/Searle — public, GitHub Pages from `main`, live at
> https://chiara-s.github.io/Searle/
>
> **Read `docs/CONTEXT.md` in the repository before doing anything.** It holds the current
> state, the settled decisions, what is next, and the conventions. Then `docs/decisions.md`
> for why each choice was made, and `docs/misconceptions.md` for the evidence base.
>
> Things to hold onto without being told again:
>
> - **One source, many documents.** Exercises, solutions, the guide's practice set and the quiz
>   are all generated from one `items.json` per resource. Never author them separately.
> - **The misconceptions are the content.** Every question carries the specific wrong answers we
>   expect and what each reveals. Writing those is the slow part and it is the point.
> - **Be honest about evidence.** 14 of 31 misconceptions are traced to the literature. Say
>   "about half". Never add a citation without checking it against a primary listing.
> - **Examples must not repeat.** A practice question that reuses a guide example's numbers
>   tests recall rather than transfer, and produces flattering data. Run
>   `python3 tools/check-variety.py content/<slug>` before committing.
> - **No build step.** Plain HTML, CSS and JS, with `marked` and KaTeX vendored. It must still
>   work in five years and be editable without a toolchain.
> - **Bump the asset version string** in every HTML file when changing CSS or JS.
>
> - **Vocabulary.** Students see **nuggets**; the documents say **skills**. Do not collapse the
>   two — "organised by skill, not by topic" is the claim that justifies the structure.
>
> **Voice.** I write in the first person, directly, with dry asides and opinions stated as
> opinions. Not balanced, not bloodless, never promotional. If a draft reads like a consultancy
> deck, it is wrong. The behavioural economics guides are the format reference; my teaching
> statement is the voice reference. Do not invent anecdotes about my teaching and attribute them
> to me — if a personal example would help, leave a marked gap for me to fill.
>
> **Keep proposed and completed distinct.** Never describe something as done that has not been
> used with students.
>
> When you finish a meaningful piece of work, update `docs/CONTEXT.md` so the next conversation
> starts from the current state.

---

## Keeping it current

`docs/CONTEXT.md` is the handoff. It is only useful if it is true, so update it whenever a
resource is finished, a decision is settled, or the next steps change. That is cheaper than
re-explaining the project, and it survives any conversation ending.
