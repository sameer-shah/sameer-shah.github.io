# CLAUDE.md

Personal website for Sameer Shah, built with **Jekyll** and hosted on **GitHub Pages**.

## How it builds and deploys

- Pushing to `main` triggers `.github/workflows/jekyll-gh-pages.yml`, which builds with
  `actions/jekyll-build-pages` (the GitHub Pages Jekyll 3.x gem set) and deploys. There is no
  separate staging — **a push to `main` is a production deploy**.
- Theme: `jekyll-theme-minimal` (set in `_config.yml`). It only provides a `default` layout.
- No Gemfile, so there is no local build setup. Verify changes by reading the Liquid/Markdown
  carefully, or check the Actions run after pushing.

## Layout

| Path | Purpose |
|---|---|
| `_config.yml` | Site title, logo, description, theme, `exclude` list |
| `index.md` | Home page: profile picture + links to every page in `content/` |
| `content/*.md` | One page per topic (about, contact, ds, photography, quotes, sports) |
| `images/` | Site images (`profile_pic.JPG` is the logo) |
| `style.css` | Currently empty and not linked from any page |
| `local/` | Git-ignored scratch space for drafts/notes. Never commit it. |

## Conventions

- Pages are Markdown with YAML front matter (`title`, `date`).
- Link between pages with `{% link content/<page>.md %}` so broken links fail the build.
- When adding a page in `content/`, also add it to the list in `index.md`.
- Use Jekyll **Liquid** syntax (`{{ page.var }}`, `{% for %}`), not Hugo syntax — the site was
  migrated from Hugo and some leftovers may remain.
- Keep `CLAUDE.md`, `local/` and `.claude/` in the `exclude` list in `_config.yml` so they are
  not published.

## Known issues

- `content/quotes.md` still uses Hugo templating (`{{ .Params... }}`, `{{ range }}`), which
  Jekyll does not understand — the quotes do not render. Should become
  `{{ page.quote_of_the_day.text }}` / `{% for q in page.quotes %}`.
- `index.md` uses `layout: home`, which `jekyll-theme-minimal` does not provide.
- `style.css` is empty and unused.

## Git

- Default branch: `main`. Commit only when asked; remember that pushing deploys the site.
