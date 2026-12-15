## Run Locally (for Testing)
npm.cmd run astro -- dev stop
npm.cmd run dev
ctl + click link

## Writing a note

Add a Markdown file directly to `src/content/posts/` with a title and date:

```markdown
---
title: My note
date: 2026-12-12
---

Write your note here.
```

The filename becomes the post URL. The newest note appears on the home page;
the full archive is available under "list all". The included `welcome.md` is an
example and can be edited or deleted. Standard Markdown works; Obsidian-specific
features such as wiki links and embeds are not converted. Single line breaks in
post paragraphs are preserved for poems; blank lines separate paragraphs.
Archive cards show the first Markdown image when present.
The theme toggle follows your device preference until you choose a theme, which
is then saved in your browser.

## Local commands

- `npm install` installs dependencies.
- `npm run dev` starts the local development server.
- `npm run build` builds the static site in `dist/`.
- `npm run preview` previews the production build.

On PowerShell, use `npm.cmd` instead of `npm` if script execution is disabled.

## Publishing

Push commits to the `main` branch to deploy with GitHub Actions. The site is
configured for `https://GralastairBean.github.io/really-really/`; internal
links and public assets must include the `/really-really` base path. Check the
repository's **Actions** tab for deployment status.
