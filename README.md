<div align="center">
<img src="https://github.com/hollson/hugo-theme-dooz/blob/master/static/assets/logo2.png?raw=true" width="180" alt="Dooz Logo"><br/>
<a href="https://gohugo.io/"><img src="https://img.shields.io/badge/Hugo-0.158%2B-ff4088?style=flat-square&logo=hugo&logoColor=white" alt="Hugo"></a>
<a href="https://github.com/hollson/hugo-theme-dooz"><img src="https://img.shields.io/badge/Hugo%20Theme-Dooz-07c160?style=flat-square" alt="Hugo Theme"></a>
<a href="https://commonmark.org/"><img src="https://img.shields.io/badge/Markdown-supported-000000?style=flat-square&logo=markdown&logoColor=white" alt="Markdown"></a>
<a href="https://github.com/hollson/hugo-theme-dooz/tree/master/exampleSite/content/post"><img src="https://img.shields.io/badge/Typography-10%20themes-6f42c1?style=flat-square" alt="Typography"></a>
<a href="https://github.com/hollson/hugo-theme-dooz/blob/master/LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License"></a>
<br/>
<b>A Hugo blog theme built for reading, free to customize</b>
<br/>
<a href="README.md">English</a> | <a href="README.zh.md">中文</a>
<br/><br/>
</div>
<br/>

Dooz is a [Hugo](https://gohugo.io) blog theme focused on reading and writing: typography switches per article, while colours, sidebar and page blocks stay replaceable, so a personal blog can be set up quickly.

- **Typography**: per-article switching; technical docs, WeChat-style posts, essays and meetup notes each get their own layout, all visible in the example site.
- **Colour presets**: default, purple, navy, terracotta, delta, rose, switchable from the navbar.
- **Reading**: built-in search, table of contents, code-block toolbar (copy, long-code folding), sidebar recommendations and related posts.
- **Content**: syntax highlighting, footnotes and task lists out of the box; Mermaid diagrams and KaTeX math on demand.
- **Foundations**: bilingual, responsive on desktop/tablet/mobile, Giscus or Waline comments, RSS and SEO fields.

**Preview:**

---

![Home page preview](https://github.com/hollson/hugo-theme-dooz/blob/master/images/screenshot.jpg?raw=true)

<br/>

## Quick start

**1. Install Hugo**: follow the [official guide](https://gohugo.io/installation/) for your platform (0.158 or newer).

```bash
# check the version
$ hugo version
hugo v0.169.0
```

**2. Try the example site**

> Several sample posts cover Markdown syntax and every typography style.

```bash
$ git clone --depth 1 https://github.com/hollson/hugo-theme-dooz.git
$ cd hugo-theme-dooz

# quick run (example site on port 1314)
$ make run

# manual run (no make? use hugo directly)
$ cd exampleSite
$ hugo server --themesDir ../.. -p 1314
```

Open `http://localhost:1314` to browse the full site.

<br/>

## Build your site

### Create the site

Create a Hugo site from scratch and copy the example site into it; the commands run as-is.

```bash
# create the site and initialise the repository
$ hugo new site my-blog
$ cd my-blog
$ git init

# add the Dooz theme
$ git submodule add https://github.com/hollson/hugo-theme-dooz themes/hugo-theme-dooz

# initialise the site from the example site (config, sample posts, Makefile)
$ ./themes/hugo-theme-dooz/website_init.sh

# start with make (port 1313)
$ make run

# or start manually
$ hugo server -D
```

Open `http://localhost:1313`: the site is yours, and only the configuration is left to change.

### Configure the site

All configuration lives in `config.toml` at the site root, and every option is commented in the example site. No need to read it all; the items below are enough to get going.

```toml
# site basics
baseURL = "https://your-domain.com/"
title   = "My Blog"

[params]
  author    = "Your Name"                       # shown on the author card and bylines
  aphorism  = "Write code. Live life."          # author one-liner
  city      = "BeiJing"                         # shown on the author card
  avatar    = "assets/avatar.jpg"               # author avatar
  themeName = "default"                         # preset: default/purple/navy/terracotta/delta/rose
  hero      = "assets/hero.jpg"                 # home hero image, each preset ships its own
  slogan    = "Share small notes, warm every path."   # hero subtitle
  repo      = "https://github.com/you/repo"     # GitHub button in the navbar

  # navbar colour / slim mode switcher, off by default
  themeSwitcher = true

  # social links: author-card icons and footer links; leave empty to hide
  github = "https://github.com/you"
  authorLinks = [
    { name = "GitHub", url = "https://github.com/you" },
    { name = "RSS",    url = "/index.xml" },
  ]

  # brand and footer
  logo          = "assets/logo.png"      # navbar image logo, falls back to logoText
  favicon       = "assets/favicon.ico"   # site icon
  email         = "you@example.com"      # contact on the author card
  footerTagline = "Write code. Live life."   # footer tagline
  footerGroups  = [
    { title = "Technical", items = [ { name = "GitHub", url = "https://github.com/you" } ] },
    { title = "Community", items = [ { name = "Mastodon", url = "https://mastodon.social" } ] },
  ]

  # home copy and sidebar widgets (featured/recent/categories/tags/archives/toc/related/recommended)
  heroTitle      = "My Blog"
  welcome        = "Welcome to my blog!"
  sidebarHome    = ["featured", "categories", "tags"]
  sidebarArticle = ["toc", "related", "categories", "tags"]

  # comments: Giscus or Waline, shown on posts once the IDs are filled in
  [params.comments]
    provider = "giscus"
    [params.comments.giscus]
      repo       = "you/your-repo"
      repoId     = "R_xxxxxxxx"
      category   = "Comments"
      categoryId = "DIC_xxxxxxxx"
```

Pagination, SEO, analytics (Baidu / GA4), multilingual menus and more are documented in the `config.toml` comments; full Chinese and English samples live in `exampleSite/config-samples/`.

<br/>

## Create a post

The command below creates a post from the theme archetype, with every field commented; fill in the front matter and start writing.

```bash
$ make new hello.md               # default post archetype
$ make new hello.md kind=guide    # guide archetype (also note / design / mood / wxchat)
```

Equivalent to `hugo new content post/hello.md` (`--kind` is appended when `kind=` is given); posts live in `content/post/`.

```yaml
---
title: "My first post"
date: 2026-01-01T10:00:00+08:00
description: "One sentence summarising the post, used in lists and search results."
categories: ["Tech"]                      # first-level category
tags: ["Hugo", "Tutorial"]                # tags
series: "Getting Started with Hugo"       # posts in one series become related reading
cover_image: "/post/cover.jpg"            # list thumbnail, optional
hero_image: "/assets/blog.jpg"            # post hero image, optional
mdTheme: "essay-songyan"                  # typography for this post, optional
pinned: false                             # pin to top
weight: 100                               # lower value ranks higher
draft: false                              # true marks a draft, never published
---
```

_See `archetypes/post.md` for the full list._

**Note**: one- or two-level categories only. The directory layout under `content/post` is the category structure, and posts in deeper directories count as the second level.

<br/>

## Publish

How do you get a finished site onto GitHub Pages or your own server? See the [**Hugo static blog build and deploy guide →**](exampleSite/content/post/hugo-static-blog-guide.md)

_GitHub Pages, Vercel and Netlify all work; free tiers are usually enough for a personal blog._

<br/>

## Theme showcase

![Theme style examples](https://github.com/hollson/hugo-theme-dooz/blob/master/images/themes.jpg?raw=true)

<br/>

## Feedback

Questions and suggestions are welcome in the [issue tracker](https://github.com/hollson/hugo-theme-dooz/issues). If the theme helps you, a **Star** is appreciated.

<br/>

## License

Released under the [MIT](LICENSE) license.
