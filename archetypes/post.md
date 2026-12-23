---
# ===== 1. Basics (required) =====
title: "{{ .Name }}"
slug: "{{ now.Unix }}"                 # URL id, yields /post/<slug>
description: "One-line summary for lists, SEO and search results"
keywords: ""                           # Search keywords, comma separated
date: {{ now.Format "2006-01-02T15:04:05Z07:00" }}
author: "{{ .Site.Params.author | default "Mafool" }}"
draft: true                          # set to false to publish

# ===== 2. Taxonomy (common) =====
# series: "MySQL for Beginners"      # Posts in a series feed each other's Further reading, before tag matching
tags: []                             # e.g. ["Hugo", "Tutorial"]
categories: []                       # categories in the sidebar and nav come from the section tree under content/post; categories only decides the archive page a post lands on and must match the post's first directory name
# archives: ["2026"]                 # Archive year; defaults to the year of the date

# ===== 3. Cover images (optional) =====
# hero_image: "/assets/blog.jpg"      # Hero image (og:image); alternatives "/assets/blog[1-4].jpg"
# cover_image: "/post/cover.jpg"      # List thumbnail on the home page
# cover_position: "left"              # Cover side on the home list: left (default) | right

# ===== 4. Layout (optional) =====
# sidebar_position: "right"            # Sidebar side: left (default) | right

# ===== 5. Compatibility and extras (optional) =====
# aliases: ["/posts/old-url/"]        # Keep old URLs working after a move
# subtitle: "Subtitle"                 # Shown under the title
# pinned: true                        # Pin to the top with a Pinned badge
# featured: true                      # List in the sidebar Featured block, independent of pinned
# enable_toc: true                    # Generate a table of contents (on by default)
# hide_toc: false                     # Hide the table of contents in the body
# enable_toc_content: false           # Expand the table of contents by default
# libraries: ["mermaid", "katex"]     # Load diagrams / math on demand
# weight: 100    # Sort weight, lower first, may be negative; default 100; order: pinned > weight > date. Section-wide: it re-ranks the whole group, so leave it out unless intended
# lastmod: {{ now.Format "2006-01-02T15:04:05Z07:00" }}  # Last modified
---


Today is {{ now.Format "2006-01-02" }}. Happy writing.

> Delete these writing notes before publishing.

## Quick start

1. **Write the summary**: turn front matter `description` into the post's abstract (used by search engines and list pages).
2. **Set taxonomy**: `categories` is **one value, the first directory under content/post** (e.g. `["Tech"]`, as an array); it only feeds the `/categories/` pages, while a directory becomes a section only when it holds an `_index.md`. `tags` takes several, e.g. `["Hugo", "Tutorial"]`.
3. **Write the body**: start on the next line in Markdown, with a blank line between paragraphs.
4. **Add images**: put files under `static/post/` and reference them as `![alt](/post/xxx.jpg)`.
5. **Preview**: `hugo server -D`, then open `http://localhost:1313`.
6. **Publish**: set `draft` to `false`, then run `hugo build --gc --minify`.

## Common syntax

```markdown
## Level-2 heading (the title comes from front matter, so the body starts at level 2)

A paragraph; separate paragraphs with a blank line, and end a line with two spaces for a hard break.

**Bold** · *italic* · [link](https://example.com) · `inline code`

> Blockquote

- First item
- Second item

![Image caption](/assets/blog.jpg)
```

For diagrams or math, uncomment `libraries` in front matter (fill `mermaid` / `katex`) and use the matching fenced block.
