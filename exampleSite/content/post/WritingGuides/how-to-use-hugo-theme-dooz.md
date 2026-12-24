---
title: "Building a Hugo Blog with Dooz"
subtitle: "Search, table of contents and code toolbar built in — install it and start writing"
slug: "how-to-use-hugo-theme-dooz"
date: 2026-11-23T00:30:00+08:00
description: "Dooz is a Hugo theme that looks good and gets out of your way: built-in site search, article table of contents, code-block toolbar, taxonomies and archives, and a responsive layout. This guide walks you from installation through configuration to publishing your first post."
keywords: "Dooz, Hugo theme, blog theme, Hugo, static site"
cover_image: "/assets/dooz_theme.png"
hero_image: "/assets/blog.jpg"
draft: false
hide_toc: false
enable_toc: true
enable_toc_content: false
author: "Hollson"
featured: true
pinned: true
categories: ["WritingGuides"]
archives: ["2026"]
---

> If you want a personal blog that looks good the moment it opens and stays comfortable for long-form writing — without messing with servers or databases — Hugo plus the Dooz theme is a light way to get there.
> This guide skips the exhaustive Hugo tour and answers three questions: **why Dooz is worth using, how to get your own blog running, and how to make it yours**. Follow along and you will see your site within half an hour.

<br/>

## 🌟 1. Why Dooz

Dooz is a Hugo theme built for developers and people who write for the long run. Instead of piling up features into a toolbox, it polishes the parts a blog actually uses: a home page that looks good out of the box, a table of contents that makes long articles easy to read, a toolbar that makes code pleasant to handle, and search plus taxonomy pages that need no extra plugins.

It does not host anything and ships no database — it only turns your Markdown into a handsome set of static pages.

Concretely, three things stand out:

- **Good-looking at first glance**: a hero home page, restrained typography and multiple colour presets — a complete site without knowing design
- **Comfortable for long reads**: a sticky sidebar TOC, code copy/collapse/line numbers and site search, equally suited to technical writing and personal notes
- **Ready to write once installed**: categories, tags, archives, comments, analytics, pinning, featured posts and series are all wired up, toggleable on demand, no custom development needed

If you want a Hugo theme that is ready to write in and still pleasant to look at a year later, Dooz is worth a try. **Hugo turns content into a site; Dooz makes that site good-looking, readable and usable.**

Theme repository: <https://github.com/hollson/hugo-theme-dooz>

<br/>

## 🧰 2. Prepare the environment

You need two things:

1. **Hugo**, preferably the extended edition, version `0.158.0` or newer
2. **Git**, for fetching the theme and deploying later

Verify both in a terminal:

```bash
hugo version
git --version
```

On macOS:

```bash
brew install hugo
```

On Windows, winget works:

```bash
winget install Hugo.Hugo.Extended
```

You can also grab the archive for your platform from [Hugo Releases](https://github.com/gohugoio/hugo/releases). Reopen your terminal afterwards so the `hugo` command is picked up.

<br/>

## 👀 3. Try the example site first

Before touching your own configuration, look at the theme in full. This step is only for evaluation — you will not be writing here.

```bash
git clone https://github.com/hollson/hugo-theme-dooz.git
cd hugo-theme-dooz/exampleSite
hugo server -D --themesDir ../..
```

Open <http://localhost:1313>.

The example site includes a home page, posts, categories, tags, archives and search — click through them and decide whether this is the style you want. Press `Ctrl + C` to stop the server.

<br/>

## 🏗️ 4. Create your own site

### 4.1 Create the site and install the theme

```bash
hugo new site myblog
cd myblog
git init

git submodule add https://github.com/hollson/hugo-theme-dooz.git themes/hugo-theme-dooz
```

If you prefer not to use submodules, clone it instead:

```bash
git clone https://github.com/hollson/hugo-theme-dooz.git themes/hugo-theme-dooz
```

The advantage of a submodule is that upgrading the theme later takes one command:

```bash
git submodule update --remote themes/hugo-theme-dooz
```

### 4.2 Start from the example config

Copy the theme's example config into your site root:

```bash
rm hugo.toml
cp themes/hugo-theme-dooz/exampleSite/config.toml config.toml
mkdir -p static/assets
```

Windows has no `rm` or `cp`: delete the generated `hugo.toml` by hand and copy `exampleSite/config.toml` into the site root.

Then start the preview:

```bash
hugo server -D
```

Open <http://localhost:1313>. If the home page shows up, the theme is wired in.

> Avoid editing files inside `themes/hugo-theme-dooz/` for the long term — a theme upgrade will overwrite your changes. To customise templates, copy the file into your site's own `layouts/` first.

<br/>

## 🧩 5. Edit config.toml: the few things to change first

The example config is thorough, but you do not need to read all of it at once. Change the following and leave the rest at its defaults.

### 5.1 Site identity

```toml
baseURL = "https://your-domain.com/"
title = "My Blog"
theme = "hugo-theme-dooz"
locale = "en-US"
defaultContentLanguage = "en"
hasCJKLanguage = false
```

- `baseURL` must end with `/`
- Leave it alone while previewing locally; set the real domain before deploying
- If the site lives under a subpath — a GitHub Pages project site, for example — write `https://username.github.io/repo-name/`

### 5.2 Author card and logo

```toml
[params]
  author = "Your Name"
  email = "you@example.com"
  city = "Your City"
  avatar = "assets/avatar.jpg"
  aphorism = "One line about yourself"

  logoText = "Your logo text"
  # logo = "assets/logo.png"
```

There is one easy trap with image paths: **write `assets/avatar.jpg` in the config, but put the file at `static/assets/avatar.jpg` — not in the site's `assets/` directory.**

The reason is that files under `static/` are published to the site root as-is, while `assets/` is for Hugo's resource pipeline and does not automatically become a reachable image URL. Likewise, if a post cover says `/post/cover.jpg`, the file belongs at `static/post/cover.jpg`.

`logo` and `logoText` are alternatives: when `logo` is set, the image wins; for a text-only logo, comment `logo` out.

### 5.3 Home page, social links and footer

```toml
  hero = "assets/hero.jpg"
  slogan = "Notes on what I learn, and how I live."

  github = "https://github.com/your-username"
  csdn = ""
  cnblog = ""
  # wechat = "assets/wechat.png"
```

- `hero` is the home page backdrop; place the file at `static/assets/hero.jpg`
- Leave a social entry empty to hide it
- `wechat` only shows up when a QR code image is configured
- `footerSocial`, `footerGroups`, `copyright` and `icp` in the footer are demo content — replace them with your own before going live, or delete what you do not need

### 5.4 Settings you should not delete yet

These are tied directly to theme behaviour; keep them as they are while you are new:

| Setting | Purpose |
| --- | --- |
| `theme = "hugo-theme-dooz"` | Without it the theme does nothing |
| `JSON` in `[outputs]` | Site search reads post data through it |
| `tag`, `category`, `archive` in `[taxonomies]` | Generates the category, tag and archive pages |
| `post = "/post/:slug/"` in `[permalinks]` | Defines the post URL structure |

Which modules appear in the sidebar is controlled by `sidebarHome`, `sidebarArticle` and friends. To keep only the TOC, related posts and recommended reading on article pages:

```toml
sidebarArticle = ["toc", "related", "recommended"]
```

Category ordering is driven by `categoriesOrder`; spaces in a name are ignored, so a display title (`Theme Demos`) and its directory (`ThemeDemos`) share one entry, and anything not listed is appended at the end.

Colour presets are selected through `themeName`: `default`, `purple`, `navy`, `green`, `ocean`, `beacon`, `rose` and `autumn`. To hide the home hero and keep only the navigation, set `themeSlim` to `true`.

<br/>

## ✍️ 6. Write your first post

### 6.1 Create the file

```bash
hugo new content post/my-first-post.md
```

Open the generated file and you will find a commented front matter block. Fill in the essentials like this:

```yaml
---
title: "My First Post"
slug: "my-first-post"
date: 2026-11-23T10:00:00+08:00
description: "One sentence about what this post covers."
draft: false
categories:
- Notes
tags:
- Hugo
- Blog
archives: ["2026"]
---
```

What the fields do:

| Field | Meaning |
| --- | --- |
| `title` | Post title, used in both lists and the article page |
| `slug` | The name in the URL; short English is best |
| `date` | Publication date, driving ordering and archives |
| `description` | List excerpt and SEO description |
| `draft` | `true` keeps it a draft; set `false` before publishing |
| `categories` / `tags` | Taxonomies; aggregate pages are generated automatically |
| `archives` | Archive year; keep it in sync with the year in `date` |

### 6.2 Start the body at level two

The theme already renders your `title` as the article heading, so do not repeat it as `# Heading` in the body — start from `##`:

```markdown
## Why I blog

Leave a blank line between paragraphs.

## What I plan to write

- Study notes
- Project retrospectives
- Everyday records
```

`##` and `###` headings feed the table of contents automatically. How deep the TOC goes is set by `tocLevels` in `config.toml`, defaulting to `["H2","H3"]`.

### 6.3 Common switches

```yaml
# Pin to the top of the home page
pinned: true

# Show in the sidebar's featured list
featured: true

# Series: posts sharing a series name link to each other
series: "Hugo Basics"

# Post cover image
cover_image: "/post/cover.jpg"

# Force the sidebar to the right on this post only
sidebar_position: "right"

# Load diagrams or math only when needed
libraries:
- mermaid
- katex
```

Leave out or delete anything you do not need. Code blocks require no extra setup: write ordinary Markdown fences and the theme adds the language badge, copy button and collapse control.

<br/>

## 🚀 7. Preview and publish

Keep the preview running while you write:

```bash
hugo server -D
```

`-D` includes drafts. Save a file and the browser reloads on its own.

When you are ready to ship:

```bash
hugo build --gc --minify
```

The generated `public/` directory is the complete static site — upload it to any static host. Common choices:

- **GitHub Pages**: free and fine for a personal blog; with Actions configured, pushing deploys
- **Cloudflare Pages**: generous bandwidth, builds automatically once a Git repo is connected
- **Vercel / Netlify**: quick to deploy, good when you want to think about less
- **Your own server / object storage**: for sites that need a custom domain and filings

Two things to check before deploying: that `baseURL` matches the final address, and that `public/` never enters Git — add this to `.gitignore`:

```gitignore
public/
resources/
```

For the full GitHub Pages workflow, Nginx configuration and a comparison of hosting platforms, see [Hugo Static Blog Guide](/post/hugo-static-blog-guide/).

<br/>

## ❓ 8. Troubleshooting

**Blank page with `found no layout file`**

The theme is not installed properly, or the `theme` name in `config.toml` does not match the directory under `themes/`. Confirm the directory is `themes/hugo-theme-dooz` and the config says `theme = "hugo-theme-dooz"`.

**Images do not show**

First confirm the file sits under `static/`, not the site's `assets/`. If the config says `assets/avatar.jpg`, the file must be `static/assets/avatar.jpg`; if a post references `/post/cover.jpg`, the file must be `static/post/cover.jpg`.

**Search returns nothing**

Check that `config.toml` still contains:

```toml
[outputs]
  home = ["HTML", "RSS", "JSON"]
```

Search needs at least two characters. After changing the config, restart `hugo server`.

**Comments or analytics do not appear**

The Giscus, Waline, Baidu Analytics and GA4 identifiers in the example config are empty — nothing loads until you fill in your own. Analytics are skipped automatically when previewing on `localhost`, which is expected.

**I edited the theme files and lost the changes after upgrading**

Do not edit `themes/`. Copy template files into your site's `layouts/` to override them; for styles only, use `assets/css/dooz.override.css`.

<br/>

## 🌱 9. What to do next

A sensible order: get the site running, then replace the author details and home image, then write your first post — and only afterwards tinker with comments, analytics and colour presets. Do not rewrite the entire config in one go; it becomes hard to tell which change broke what.

Useful links:

- Dooz theme: <https://github.com/hollson/hugo-theme-dooz>
- Hugo documentation: <https://gohugo.io/documentation/>
- Hugo installation: <https://gohugo.io/installation/>
- Markdown quick reference on this site: [Markdown Syntax Guide and Examples](/post/markdown-syntax-guide/)
- Full setup and deployment walkthrough: [Hugo Static Blog Guide](/post/hugo-static-blog-guide/)
