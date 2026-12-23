---
# ===== Basics (required) =====
title: "{{ .Name }}"
slug: "{{ now.Unix }}"                 # URL id, yields /post/<slug>
description: "One-line summary suited to sharing on WeChat"
keywords: ""                           # Search keywords, comma separated
date: {{ now.Format "2006-01-02T15:04:05Z07:00" }}
draft: true                          # set to false to publish
tags: []                             # e.g. ["WeChat", "Typography"]
categories: []                       # categories in the sidebar and nav come from the section tree under content/post; categories only decides the archive page a post lands on and must match the post's first directory name

# ===== Optional (uncomment as needed) =====
# hero_image: "/post/cover.jpg"       # Hero image, doubles as the WeChat cover
---


> A template for WeChat articles: clear heading levels, quotes that carry the point, tidy lists, ready to paste into the WeChat editor. Replace the sample copy before publishing.

<br/>

## 🌟 1. Opening: lead with a question

Start with something readers care about, or a line sharp enough to keep them reading.

e.g. **Why does the same article read better from some writers?**

> A good opening does not set the scene; it names a question already in the reader's head.

<br/>

## 💡 2. Core argument

State the thesis in a paragraph; **bold** what matters and use `inline code` for terms.

### 2.1 Point one: clear structure

Develop the first point, using lists to keep it readable:

- **Key one**: one line
- **Key two**: one line
- **Key three**: one line

### 2.2 Point two: visual comfort

Numbered lists suit steps and sequences:

1. First step
2. Second step
3. Third step

<br/>

## 🛠️ 3. Tools or code

For typesetting, [**the WeChat Markdown editor**](https://markdown.com.cn/wechat/) is handy: write in Markdown, copy once, paste into the WeChat editor, with several built-in themes and no manual formatting.

For tutorial posts, a snippet works too:

```bash
hugo new content --kind wxchat content/post/your-article.md
```

| Element | Markdown | Reads as |
| --- | --- | --- |
| Emphasis | `**text**` | Bold highlight |
| Quote | `> text` | A callout card |
| Heading | `## Heading` | Clear hierarchy |

<br/>

## 📝 4. Wrap-up

> Close with one line that answers the question from the opening.

Thanks for reading; if this helped, a like, a share or a comment goes a long way.

---

*Typeset in Markdown, tuned for reading on WeChat.*
