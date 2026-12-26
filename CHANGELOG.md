# Changelog

## 1.1.2 (2026-12-26)

- **Demo content the site can read.** The demo documents had a dot in their id (`page.home`), and Sanity shows such a
  document only to someone signed in. They now have a hyphen (`page-home`). Imported the demo content before? See README
  › Set up Sanity. To upgrade, copy `frontend/seed/` and `frontend/scripts/seed.mjs`.

## 1.1.1 (2026-11-29)

Demo content: the About page's split section no longer contradicts itself (a day a month, not two).

## 1.1.0 (2026-11-29)

The insert menu shows a picture of every section, grouped under Intro, Content, Proof and Action (grid view, with the
list view one click away); the pictures are in `studio/static/sections/`. The demo's About page gains a split and a
media section, so every one of the 19 sections appears somewhere in the demo. Live demo at verso.themes.dev.

## 1.0.0 (2026-11-29)

First release: a marketing site for Astro and Sanity with a page builder of 19 sections (announcement, header, footer,
hero, page header, logos, features, steps, split, media, stats, content, testimonials, team, pricing, FAQ, posts,
newsletter, call to action), each a native `.astro` component and a Sanity object type from the same definition. Any
page document gets its own address on the next build. Built on the same Studio, visual editing, SEO and Cloudflare
setup as Recto for Astro, in Geist with one deep green accent. Demo content for an invented company, Fernway.

Tested against a real Sanity project before release (seed, a build from the dataset, the Studio, Presentation in
`astro dev` and in the built Worker). Fixed on the way: the Worker now runs first for `/preview/*` and `/api/*`
(`run_worker_first`), so the Studio's preview reaches the draft-mode route on Cloudflare; visual editing is pre-bundled
in `astro dev`, so click-to-edit starts; the preview reloads once more after a burst of edits, so it never stays a few
keystrokes behind; preview redirects stay on the site; and the README asks for the site's address in the CORS origins,
without which the logos stay blank.
