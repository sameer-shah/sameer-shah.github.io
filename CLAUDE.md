# CLAUDE.md

Root landing page for Sameer Shah's sites, hosted on **GitHub Pages** at
`https://sameer-shah.github.io/`. This repo is only a **thin skeleton**: a profile photo and a
list of links. All real content lives in other repos, each published as its own project site at
`https://sameer-shah.github.io/<repo-name>/` (see `local/docs/website_setup.md` if present).

## How it builds and deploys

- Plain static files, no build step. Pushing to `main` runs `.github/workflows/pages.yml`, which
  uploads **only the `site/` folder** and deploys it. There is no staging — **a push to `main` is
  a production deploy**. Work on a branch.
- Pages source must be set to **GitHub Actions** (Settings → Pages).
- Anything outside `site/` (README, CLAUDE.md, `.claude/`, `local/`) is never published.

## Layout

| Path | Purpose |
|---|---|
| `site/index.html` | Landing page: header (photo left, name, theme toggle pinned top right, links to About/Content/Projects/Contact in section order), **About** section, **Content** section (links to pages of the content site), **Projects** section (one card per project repo), **Contact** section. About and Contact live only here, not in the content repo. |
| `site/404.html` | Shared 404, also used by project sites without their own |
| `site/style.css` | Styles for both pages. Dark palette keys off `data-theme` on `<html>` |
| `site/theme.js` | Light/dark toggle, loaded in `<head>` on both pages. Shares the `pref-theme` localStorage key with the PaperMod content site (same origin), so the choice carries across |
| `site/images/profile_pic.JPG` | Profile photo (also the favicon) |
| `local/` | Git-ignored scratch space for drafts/notes. Never commit it. |

## Conventions

- To add a content page, add an `<li>` to the Content section's `.grid` list; to add a project, add an `<li>` with
  a `<strong>` name and `<span>` description to the `.projects` list in `site/index.html`.
- `index.html` uses relative paths; `404.html` uses absolute paths (`/style.css`) because it is
  served at arbitrary URLs.
- Don't create a folder in `site/` with the same name as another repo — it would shadow that
  repo's project site.
- Content links point at the content repo's Pages site (`content/<page>/`). Project links
  use `<repo-name>/` once the repo is on GitHub Pages (e.g. `fractals_geometric/`); the rest
  still point at Firebase until they move.

## Git

- Default branch: `main`. Pushing deploys the site.
- **Local commits are fine whenever useful, but always ask before pushing to any remote** — in
  this repo and in the sibling repos it links to (`content`, `samsan_tic_tac_toe`, fractals, etc.).
  A request to make changes is not approval to push; ask each time.
