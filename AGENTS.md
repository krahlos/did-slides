# AGENTS.md

Guide for AI agents working in this repo. Read [README.md][rm] first: purpose, talks,
presenting, build, repo layout, hooks and licenses are there and not repeated here.

[rm]: README.md

## Files

- Slide files are named by content, no numbers.
- `<talk>.index.html` and `index.html` are generated: never edit them by hand, but commit them.
- Social cards `cards/*.png` are generated too. After a new talk, or a change to a title, subtitle,
  event, theme or the list of talks, run `node src/build.js --cards` and commit the changed cards
  (needs Chromium; `CHROME=/path/to/chrome` if it is not on PATH). Look at the images before you commit.

## Technical rules

- Must work over `file://`: no ES modules, no `fetch`, no CDN. Everything lives in the repo.
- No npm and no build tool besides `node src/build.js`. Ask before adding any dependency.
- Sober design:
  - Atkinson Hyperlegible, light background.
  - Default theme `eu` (EU blue `#003399`, politically neutral).
  - Optional themes `gruene`, `did` and `eurosky` reuse the public brand colors
    (`src/<theme>.style.css`, `theme` in `deck.toml`, Shift+E/G/D/K live).
  - Their logos and typefaces follow the third-party rule below.
  - Text colors keep at least 4.5:1 contrast. Light brand colors only for bars.
- Criticism and response (`layout: procon`) always get equal visual weight.
- Third-party images, logos and fonts:
  - Only where the law allows their use: a license, the owner's published terms or
    permission, or no right that applies.
  - Trademark law [does not apply outside commercial use][wd]; copyright on the artwork still can.
  - Record the basis in `REUSE.toml`: one annotation per file, terms in `LICENSES/`.
  - Credit via `credit:` where the terms ask for it.
  - A press kit or brand page the owner publishes for download without restrictions counts as
    implied consent (BGH I ZR 69/08, I ZR 140/23), but only for its evident purpose: showing the
    product in a talk about it. Use the files unmodified, imply no endorsement, record the URL
    and retrieval date in the license file. Ask in writing for anything beyond that.

[wd]: https://www.bundestag.de/resource/blob/1183552/WD-7-037-26.pdf

## Content

- Accuracy above everything. Only sourced claims, every slide has `source:`. Prefer primary
  sources; media coverage only in the press section of a talk.
- Sober tone, no advertising or propaganda, including for the host.
- Never fill in numbers, dates or quotes from memory or training data: verify and cite them.

## Workflow

- **Never commit, amend or push without the user's explicit permission for that change.**
  Finish the work, show what changed, propose the commit message(s), then wait for an OK.
- Small commits using Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:` …).
- Run `prek run --all-files` before larger commits.
- PR text: fill in `.github/pull_request_template.md`, it becomes the squash commit body.
  Stack or base notes go in a PR comment, not the PR text.
- Credit the agent only with a `Co-Authored-By` trailer in each commit. No "Generated with …"
  lines or other tool notes in commit messages or PR texts.
- Agent hooks live in `.agents/hooks/` (linked for Claude as `.claude/hooks`).
- No codespell or other English spell fixer: it corrupts German text.
- Do not delete files with `rm`; use `git rm` for tracked files, otherwise ask the user.
