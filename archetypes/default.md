---
# ===== 1. Basics (required) =====
title: "{{with slicestr .Name (len (index (split .Name "-") 0))}}{{replace . "-" " "|strings.TrimLeft " "|title}}{{end}}"
slug: "{{ now.Unix }}"                 # URL id, yields /post/<slug>
description: "One-line summary for lists, SEO and search results"
keywords: ""                           # Search keywords, comma separated
date: {{ now.Format "2006-01-02T15:04:05Z07:00" }}
draft: true                          # set to false to publish

# ===== 2. Taxonomy (common) =====
tags: []                             # e.g. ["Hugo", "Tutorial"]
categories: []                       # categories in the sidebar and nav come from the section tree under content/post; categories only decides the archive page a post lands on and must match the post's first directory name

# ===== 3. Optional (uncomment as needed) =====
# author: "{{ .Site.Params.author | default "Mafool" }}"
# subtitle: "Subtitle"
# hero_image: "/post/cover.jpg"       # Hero image (og:image); falls back to the site default
# cover_image: "/post/cover.jpg"      # List thumbnail on the home page
# archives: ["2026"]                 # Archive year; use the post date's year
# pinned: true                       # Pin to the top
# showtoc: false                      # Hide the table of contents
# libraries: ["mermaid", "katex"]    # Diagrams / math
# weight: 100                        # Sort weight, lower first, default 100. Section-wide: it re-ranks the whole group, so leave it out unless intended
# lastmod: {{ now.Format "2006-01-02T15:04:05Z07:00" }}
---


Today is {{ now.Format "2006-01-02" }}. Happy writing.

> How to write: fill in `description`, `tags` and `categories` (one value, the first directory under content/post), write the body in Markdown with a blank line between paragraphs, preview with `hugo server -D`, then set `draft` to `false` to publish. Uncomment `libraries` when you need diagrams or math.
