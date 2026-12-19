---
title: "Hugo Static Blog Guide"
slug: "hugo-static-blog-guide"
date: 2024-08-18T00:00:00+08:00
description: "A hands-on guide to building a static blog with Hugo: installation and configuration, creating posts and themes, local preview and publishing, a complete GitHub Pages deployment workflow, plus other free hosting options worth considering."
keywords: "Hugo, static blog, Markdown, GitHub Pages"
draft: false
hide_toc: false
enable_toc: true
enable_toc_content: false
author: "Hollson"
featured: true
weight: 10
hero_image: "/assets/blog3.jpg"
categories: ["Writing Guides"]
tags: ["Hugo"]
pinned: false
archives: ["2024"]
---


# Hugo Static Blog Guide


<br/>

## 📖 1. What Hugo is

[Hugo](https://gohugo.io) is an open-source static site generator written in Go and known for its speed: write in Markdown and it produces static pages directly.

<br/>

## ⚙️ 2. Installing Hugo

> Always download the latest release from [Hugo Releases](https://github.com/gohugoio/hugo/releases) and pick the **extended** build.

### 2.1 macOS

```bash
tar -zxvf hugo_extended_0.169.0_darwin-arm64.tar.gz	 # Apple silicon
tar -zxvf hugo_extended_0.169.0_darwin-amd64.tar.gz	 # Intel
sudo mv hugo /usr/local/bin/
hugo version
```

### 2.2 Windows

Download and install `hugo_extended_0.169.0_windows-amd64.zip`, add it to the **system PATH**, then reopen the terminal and run `hugo version`.

### 2.3 Verifying and getting help

```bash
$ hugo version    # show the version
$ hugo help       # show help
```

**Common usage**

```bash
Command form:
  hugo                       # build the site
  hugo [command] [flags]     # subcommand plus flags

Common subcommands:
  new         # create content, a site or a theme: hugo new content | site | theme
  build       # build the site into public/
  server      # start the local server on port 1313 with live reload
  mod         # manage Hugo Modules
  list        # list content (drafts / future / expired ...)
  version     # show the version

Common flags:
  -D, --buildDrafts           # include drafts in the build
  -F, --buildFuture           # include posts dated in the future
  -E, --buildExpired          # include expired posts
  -b, --baseURL string        # site root URL; required when deploying to a subpath
  -d, --destination string    # output directory, public by default
      --minify                # minify the output
      --gc                    # clean caches after building
```

**Examples**

```bash
hugo build --minify --gc              # production build
hugo build -D                         # build including drafts
hugo server -D                        # local preview including drafts
hugo new content post/hello.md        # create a post
hugo new site my_blog                 # create a site
```

<br/>

## 🏗️ 3. Creating a project

### 3.1 Create a site

```bash
hugo new site my_blog
cd my_blog
```

### 3.2 Directory layout

```bash
$ tree my_blog/
├── archetypes/          # content templates: front matter skeleton for new posts
│   └── default.md
├── assets/              # files for Hugo Pipes (SCSS/TS), not emitted directly
├── content/             # the body of the site, all Markdown
├── data/                # structured data (yaml/json/toml) readable from templates
├── hugo.toml            # site configuration
├── i18n/                # translations
├── layouts/             # templates, taking priority over the theme
├── static/              # files copied verbatim to the output root
└── themes/              # themes
```

Key conventions:

- `content/post/xxx.md` → `public/post/xxx/index.html`
- `static/images/a.png` → referenced in the body as `/images/a.png` (copied as-is, untouched)
- Once the config grows, split it across `config/_default/` (`params.toml`, `menus.toml` and so on); Hugo merges them automatically.

### 3.3 Running the server

```bash
hugo server
```

With no theme installed you will see `found no layout file ...` and a blank page. That is expected and resolves once a theme is installed (section 5).

<br/>

## ✍️ 4. Creating posts

### 4.1 New post

```bash
hugo new content post/first-post.md
```

This generates `content/post/first-post.md`, using the skeleton from `archetypes/default.md`:

```toml
+++
date = '2026-11-13T23:44:47+08:00'
draft = true
title = 'First Post'
+++
```

- `draft = true` means the post is **not built** by default; add `-D` when previewing and flip it to `false` before publishing
- `title` comes from the filename; write it out by hand when the title is not plain ASCII

### 4.2 Metadata fields

| Field | Meaning |
| --- | --- |
| `title` | Title, used in lists, the article page and SEO |
| `date` | Publication date, determining order |
| `draft` | `true` keeps it a draft and out of builds |
| `description` | Excerpt for list pages and SEO |
| `tags` / `categories` | Taxonomies; aggregate pages are generated automatically |
| `slug` | URL segment; falls back to the filename |
| `weight` | Sort weight, smaller comes first |
| `aliases` | Redirect old links with a 301 |

### 4.3 A blog example

`content/post/hugo-quickstart.md`:

````markdown
+++
title = 'Hugo Quickstart'
date = '2026-11-13T10:00:00+08:00'
draft = false
description = 'Build a Hugo blog from scratch.'
tags = ['Hugo', 'Blog']
categories = ['Tech']
slug = 'hugo-quickstart'
+++

## Getting started

```bash
hugo new site my_blog && cd my_blog
```

Put images in `static/images/` and reference them from the site root:

![Diagram](/images/demo.png)
````

### 4.4 Preview and build

```bash
hugo server -D                  # preview with drafts at http://localhost:1313, reloading on save
hugo build --minify --gc        # build; output lands in public/
```

Never commit `public/`; add `public/` and `resources/` to `.gitignore`.

<br/>

## 🎨 5. Blog themes

### 5.1 Building your own theme

```bash
hugo new theme my-hugo-theme
```

```bash
themes/my-hugo-theme/
├── archetypes/default.md
├── assets/css/main.css, assets/js/main.js
├── layouts/
│   ├── baseof.html          # site-wide skeleton
│   ├── home.html            # home page
│   ├── page.html            # single page / article
│   ├── section.html         # list page
│   └── _partials/           # head, header, footer, menu
├── static/favicon.ico
├── theme.toml               # theme metadata
└── hugo.toml                # theme defaults
```

Fill in `name`, `license` and `min_version` in `theme.toml`, then enable it in the site's `hugo.toml`:

```toml
theme = 'my-hugo-theme'
```

Do not edit templates inside `themes/` — an upgrade will overwrite them. Copy the file into the site's `layouts/` first: lookup priority is **site `layouts/` over theme `layouts/`**.

### 5.2 Third-party themes

> Using [hugo-theme-dooz](https://github.com/hollson/hugo-theme-dooz) as an example; any theme works the same way:

```bash
# Submodule (recommended, makes upgrades simple)
git submodule add https://github.com/hollson/hugo-theme-dooz.git themes/hugo-theme-dooz
git submodule update --init --recursive
```

```toml
# hugo.toml
theme = 'hugo-theme-dooz'
```

The theme ships an `exampleSite/`, whose config and content you can copy directly:

```text
themes/hugo-theme-dooz/exampleSite/
```

For a Chinese site, add:

```toml
defaultContentLanguage = 'zh'
hasCJKLanguage = true
```

Theme directory: <https://themes.gohugo.io>

<br/>

## 🚀 6. Publishing

### 6.1 GitHub Pages

> The repository must be **public** (a free account limitation). The repository name determines the URL:

- `<username>.github.io` → `https://<username>.github.io`
- any other name → `https://<username>.github.io/<repo>/`

**1. Initialise and push**

```bash
git init
git add . && git commit -m 'init blog'
git branch -M main
git remote add origin git@github.com:<username>/<repo>.git
git push -u origin main
```

**2. Switch the publishing source**

Repository → **Settings** → **Pages** → set Source to **GitHub Actions** (it applies immediately; there is no save button).

**3. Create `.github/workflows/hugo.yaml`**

```yaml
name: Deploy Hugo site to Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

defaults:
  run:
    shell: bash

jobs:
  build:
    runs-on: ubuntu-latest
    env:
      HUGO_VERSION: 0.169.0    # keep in sync with your local version
    steps:
      - uses: actions/checkout@v6
        with:
          submodules: recursive     # required when the theme is a submodule
          fetch-depth: 0

      - name: Install Hugo
        run: |
          wget -O ${{ runner.temp }}/hugo.deb \
            https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_extended_${HUGO_VERSION}_linux-amd64.deb
          sudo dpkg -i ${{ runner.temp }}/hugo.deb

      - name: Setup Pages
        id: pages
        uses: actions/configure-pages@v6

      - name: Build
        env:
          HUGO_ENVIRONMENT: production
        run: hugo build --gc --minify --baseURL "${{ steps.pages.outputs.base_url }}/"

      - name: Upload
        uses: actions/upload-pages-artifact@v5
        with:
          path: ./public

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v5
```

**4. Push**

```bash
git add .github/workflows/hugo.yaml
git commit -m 'add pages workflow'
git push
```

Once both jobs turn green on the Actions page, the site is live.

Two things to double-check:

- Never hardcode `baseURL`; a project site must use the `base_url` injected by CI, otherwise assets 404
- When the theme is a submodule, `submodules: recursive` is mandatory, and `.gitmodules` must use an HTTPS URL

Custom domain: under Pages → **Custom domain**, enter the domain, configure DNS and tick **Enforce HTTPS**.

### 6.2 Hosting on your own server

**Gitee Pages has been discontinued; `.gitee.io` can no longer be enabled.**

```bash
hugo build --minify --gc --baseURL https://blog.example.com/
tar -zcvf blog.tar.gz public

scp blog.tar.gz root@your-server:/srv/www/
ssh root@your-server 'cd /srv/www && tar -zxvf blog.tar.gz && rm -rf blog && mv public blog'
```

Nginx configuration:

```nginx
server {
    listen 80;
    server_name blog.example.com;
    root /srv/www/blog;
    index index.html;
    location / { try_files $uri $uri/ =404; }
}
```

> Apply it with `nginx -t && nginx -s reload`; get certificates through `certbot` or your cloud provider's SSL service.

Other options: keep the code on Gitee and publish via Cloudflare Pages / Vercel / GitHub Pages, or use object storage (OSS / COS) with a CDN.

### 6.3 Other hosting platforms

If you would rather not run a server, the following all have free tiers and appear in Hugo's official [Host and deploy](https://gohugo.io/host-and-deploy/) guide:

| Platform | Why consider it | Limitations |
| --- | --- | --- |
| **Cloudflare Pages** | Unlimited bandwidth, custom domain plus HTTPS, builds on Git push — the free default | Access from mainland China can be slow |
| **Vercel** | Fastest deploys and good preview environments | The free Hobby tier is for **personal, non-commercial** use only |
| **Netlify** | Mature ecosystem with plenty of extras | Monthly caps on bandwidth and build minutes |
| **GitLab Pages** | CI included, **repositories can be private** | Limited free CI minutes |

> The artifact is always `public/`; switching platforms only means changing `baseURL` and setting the build command to `hugo build --gc --minify`. Check each provider's site for current free-tier limits.

<br/>

## 🔗 Resources

> Hugo: https://gohugo.io
> Installation docs: https://gohugo.io/installation/
> Releases: https://github.com/gohugoio/hugo/releases
> Theme directory: https://themes.gohugo.io
> GitHub Pages: https://docs.github.com/en/pages
