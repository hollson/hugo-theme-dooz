---
# ===== Basics (required) =====
title: "{{ .Name }}"
slug: "{{ now.Unix }}"                 # URL id, yields /post/<slug>
description: "The conclusion of this note in one line"
keywords: ""                           # Search keywords, comma separated
date: {{ now.Format "2006-01-02T15:04:05Z07:00" }}
draft: true                          # set to false to publish
tags: []                             # e.g. ["Notes", "Productivity"]
categories: []                       # categories in the sidebar and nav come from the section tree under content/post; categories only decides the archive page a post lands on and must match the post's first directory name

# ===== Optional (uncomment as needed) =====
# cover_image: "/post/cover.jpg"      # List thumbnail
# libraries: ["mermaid", "katex"]    # Diagrams / math
---


A good note leads with the answer. Replace the sample text before publishing.

<br/>

## 💡 1. Conclusion

> State the conclusion in one line so readers know within ten seconds what this note is about.

e.g. Hugo archetypes are content templates applied by `hugo new`, saving the repeated front matter.

<br/>

## 📌 2. Key points

- **Conclusion first**: answer, then evidence; never make readers guess.
- **Key detail**: add one easily missed point, using `inline code` for commands or flags.
- **Open question**: leave one follow-up direction.

Keep the commands used along the way:

```bash
hugo new content --kind note content/note/your-note.md
```

<br/>

## 🔗 3. References

Further reading, links, or a short reflection:

| Resource | About |
| --- | --- |
| [Hugo Archetypes](https://gohugo.io/content-management/archetypes/) | Official docs on templates |
| [Hugo Commands](https://gohugo.io/commands/) | Command reference |

> A good note is written for your future self, not for an audience.

---

*Quick notes, for reference only.*
