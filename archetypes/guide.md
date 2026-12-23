---
# ===== Basics (required) =====
title: "{{ .Name }}"
slug: "{{ now.Unix }}"                 # URL id, yields /post/<slug>
description: "What this guide solves, and for whom, in one line"
keywords: ""                           # Search keywords, comma separated
date: {{ now.Format "2006-01-02T15:04:05Z07:00" }}
draft: true                          # set to false to publish
tags: []                             # e.g. ["Tutorial", "Tooling"]
categories: []                       # categories in the sidebar and nav come from the section tree under content/post; categories only decides the archive page a post lands on and must match the post's first directory name

# ===== Optional (uncomment as needed) =====
# hero_image: "/post/cover.jpg"
# libraries: ["mermaid", "katex"]    # Diagrams / math
---

> A good guide is clear about the scenario, copy-pasteable in its steps, and verifiable in its result. Replace the sample copy and commands before publishing.

<br/>

## 🧭 1. When to use it

One line on when to follow this guide, so readers can decide whether it is what they need.

> When you need **XXX** without stepping on the usual traps, follow these steps; about ten minutes.

<br/>

## ✅ 2. Prerequisites

List the environment and dependencies up front, so nobody gets stuck halfway:

- **Environment**: e.g. Hugo v0.169.0, Node.js 20+
- **Already in place**: e.g. a working Git repository
- **Background**: basic command-line familiarity

> On version doubt, run `hugo version` first.

<br/>

## 🛠️ 3. Steps

### 3.1 Step 1: scaffold

One line on what happens, then the command to copy:

```bash
hugo new content --kind guide content/guide/your-guide.md
```

### 3.2 Step 2: adjust the key settings

Explain what to change, stressing the essentials in bold:

```toml
baseURL = "https://example.com/"   # your real domain
theme = "hugo-theme-dooz"          # theme name
```

### 3.3 Step 3: preview

```bash
hugo server -D
```

Open `http://localhost:1313` and the result should be there.

<br/>

## 🔍 4. Verification

Output like this means success:

```bash
$ hugo version
hugo v0.169.0 darwin/amd64 BuildDate=unknown
```

| Check | Expected |
| --- | --- |
| Command run | No errors |
| Page load | Opens normally, styles intact |
| Build output | Matching HTML under `public/` |

<br/>

## ❓ 5. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Command not found | Not installed or not on PATH | Reinstall and set PATH |
| Output stale | Cache not cleared | Run `hugo build --gc --minify` |
| 404 page | baseURL mismatch | Check `baseURL` in config |
| Styles missing | Theme not loaded | Make sure `theme` matches the folder in themes/ |

---

*Questions welcome in the comments; this guide keeps growing.*
