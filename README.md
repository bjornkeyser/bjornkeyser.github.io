# bjornkeyser.github.io

Personal site of Björn Keyser: research, work and CV. Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the static site to dist/
npm run preview  # serves dist/ to check the real build
```

Node 22.23 or newer.

## Where things are

| What | Where |
| --- | --- |
| CV content (positions, publications, talks, grants, skills) | `src/data/cv.ts` |
| CV as PDF | `public/cv-bjorn-keyser.pdf` |
| Projects | `src/content/projects/<slug>/index.md` + images next to it |
| Videos, GIFs | `public/media/` |
| Papers (PDF) | `public/papers/` |
| Pages | `src/pages/` |
| Shared layout, header, footer | `src/layouts/`, `src/components/` |
| All styling | `src/styles/global.css` |
| Compass needles in the hero | `src/scripts/field.ts` |

The home page and `/cv/` both read from `src/data/cv.ts`, so the CV only has to be changed in one place.

## Add a project

1. Make a folder `src/content/projects/my-project/` (the folder name becomes the URL: `/work/my-project/`).
2. Put a cover image in it and an `index.md`:

   ```md
   ---
   title: My project
   kind: creative            # or: research
   date: 2026-03-01          # used for sorting
   summary: One or two sentences for the card and the top of the page.
   cover: ./cover.jpg
   featured: true            # creative + featured = shown on the home page
   with: [Someone Else]
   tech: [Blender, Python]
   tags: [design, video]     # used to pick "Related" projects
   images:
     - ./still-1.jpg
   video: /media/my-project.mp4   # file in public/media/
   ---

   The text, in Markdown.
   ```

   All fields are listed and explained in `src/content.config.ts`. A typo in a field name or a missing image fails the build with a message saying which file.

Images next to the Markdown file are resized and converted to WebP at build time, so commit the original. Videos are served as they are: keep them small.

## Workflow

`main` is what is live. Don't commit to it directly:

```bash
git switch -c my-change          # work on a branch
git add -A && git commit -m "…"
git push -u origin my-change
gh pr create --fill              # the pull request builds the site as a check
gh pr merge --squash             # merging to main deploys it
```

`.github/workflows/deploy.yml` builds on every pull request and deploys on every push to `main`. For this to work, the repository's **Settings → Pages → Source** must be set to **GitHub Actions** (not "Deploy from a branch").

## Credits

Type: [TeX Gyre Heros](https://www.gust.org.pl/projects/e-foundry/tex-gyre/heros) (GUST Font License).
