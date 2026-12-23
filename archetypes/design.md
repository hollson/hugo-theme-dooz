---
# ===== Basics (required) =====
title: "{{ .Name }}"
slug: "{{ now.Unix }}"                 # URL id, yields /post/<slug>
description: "The design goal and its core conclusion in one line"
keywords: ""                           # Search keywords, comma separated
date: {{ now.Format "2006-01-02T15:04:05Z07:00" }}
draft: true                          # set to false to publish
tags: []                             # e.g. ["Architecture", "Design"]
categories: []                       # categories in the sidebar and nav come from the section tree under content/post; categories only decides the archive page a post lands on and must match the post's first directory name

# ===== Optional (uncomment as needed) =====
# hero_image: "/post/cover.jpg"
# libraries: ["mermaid"]             # Architecture and flow diagrams
---


A good design doc answers three things: why, what, and what was given up. Replace the sample text before publishing.

<br/>

## 🎯 1. Context

<!-- The problem, the constraints, the current state -->

We face **XXX**: under `scenario A` the current approach shows `a concrete pain point`, hurting `a business or UX metric`.

- **Today**: one line on how it works
- **Pain**: one line on what falls short
- **Goal**: one line on the expected outcome

> One line on why this matters, so reviewers land in the context at once.

<br/>

## 🏗️ 2. Approach

Summarise the idea in a paragraph, then break it down:

1. **Core idea**: the essence in one line
2. **Modules**: responsibilities and interactions
3. **Flow**: a diagram beats prose

```mermaid
flowchart LR
    A[Input] --> B[Process] --> C[Output]
    B --> D[(Storage)]
```

<br/>

## ⚖️ 3. Trade-offs

There is no silver bullet; name the cost of each choice:

| Option | Pros | Cost | Verdict |
| --- | --- | --- | --- |
| A | Simple, maintainable | Limited scalability | ✅ Chosen |
| B | Flexible, extensible | Complex and costly | Deferred |
| C | Best performance | Steep learning curve | Fallback |

> **Verdict**: at the current scale and team size, go with **A**.

<br/>

## 🚀 4. Delivery and validation

- **Steps**: 1. rework A; 2. migrate B; 3. canary checks.
- **Signals**: data or observations that prove success (e.g. latency down 30%).
- **Rollback**: how to return to the old design.

```bash
# validation example
hugo build --gc --minify && echo 'build ok'
```

---

*Design is the art of trade-offs: record what you chose, and why you let the rest go.*
