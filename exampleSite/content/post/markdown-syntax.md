---
title: "Markdown Syntax Guide and Examples"
slug: "markdown-syntax-guide"
date: 2024-03-22T09:00:00+08:00
description: "A clear, example-driven guide to Markdown: headings, paragraphs, emphasis, blockquotes, lists, code blocks, links, images, escaping and inline HTML. Written for beginners and handy as a reference while you write."
keywords: "Markdown, basic syntax, writing"
draft: false
hide_toc: false
enable_toc: true
enable_toc_content: false
series: "markdown"
featured: true
author: "Hollson"
hero_image: "/assets/blog4.jpg"
weight: 12
categories: ["Writing Guides"]
tags: ["markdown"]
archives: ["2026"]
libraries: ["mermaid", "katex"]
---


# Markdown Syntax Guide and Examples

Markdown is a popular lightweight markup language: a handful of symbols produce headings, lists, links and more, so your attention stays on the writing itself. What follows is a tour of Markdown with plenty of live examples, enough for a beginner to read through and start using it right away.

## Features

- 📝 **Live preview** — edit on the left, render on the right
- 🌙 **Dark mode** — switch themes in one click
- 💾 **Autosave** — content is kept in browser storage
- 🎨 **Syntax highlighting** — supports many languages
- 📊 **Mermaid diagrams** — flowcharts, sequence diagrams and more
- 🧮 **Math** — rendered with KaTeX
- 📋 **Table of contents** — insert one with [TOC]



## Syntax examples

### Text styles

**Bold**, *italic*, ~~strikethrough~~, ==highlight==, `inline code`

### Headings

The number of `#` characters sets the heading level:

```
# Heading 1

## Heading 2

### Heading 3
```

### Links

Square brackets plus parentheses create a link: [Markdown tutorial](https://markdown.com.cn/intro.html).
### Images

To insert an image:

![San Juan Mountains](../san-juan-mountains.jpg)


### Unordered lists

Start each item with a `-` followed by a space:

- Item one
- Item two
- Item three

To nest a list, indent before the `-`:

- Item one
- Item two
  - Nested item 2.1
  - Nested item 2.2


### Ordered lists

Type a number, a `.` and a space:

1. First
2. Second
3. Third

### Code blocks

```javascript
function hello() {
  console.log('Hello, Markdown!');
}
```

### Task lists

- [x] Finished item
- [ ] To-do item
- [ ] Another task

### Tables

| Feature | Status | Notes |
|------|------|------|
| Live preview | ✅ | Edit left, render right |
| Autosave | ✅ | Stored in localStorage |
| Export | ✅ | Markdown / HTML |

### Blockquotes

> "Markdown is a lightweight markup language that lets you focus on the writing itself."

### Footnotes

Here is a footnote reference[^1].

[^1]: And this is the footnote text.

### Math

**Mass–energy equivalence:** $E = mc^2$

**Golden ratio:** $$ \varphi = \dfrac{1+\sqrt5}{2}= 1.6180339887… $$


**Calculus:**
$$
\int_{a}^{b} f(x) \, dx = F(b) - F(a)
$$

**Infinity:**
$$
 \varphi = 1+\frac{1} {1+\frac{1} {1+\frac{1} {1+\cdots} } } 
$$


### Mermaid diagrams


```mermaid
graph TD;
  A[Start]-->B[Process];
  A-->C[Review];
  B-->D[Done];
  C-->D;
```

```mermaid
sequenceDiagram
  participant Alice
  participant Bob
  Alice->Bob: Hi, how have you been?
  loop Health check
      Bob->Bob: Stop overthinking
  end
  Note right of Bob: Rational thought<br/>takes over...
  Bob-->Alice: Pretty good!
  Bob->Carol: And you?
  Carol-->Bob: All good!
```

```mermaid
graph TD
A[Difficulty] -->|Text| B(Choice)
B --> C{Decision}
C -->|Option one| D[Outcome one]
C -->|Option two| E[Outcome two]
```

```mermaid
gantt
section Phase
Completed  :done,    des1, 2014-01-06,2014-01-08
In progress :active,  des2, 2014-01-07, 3d
Task 1     :         des3, after des1, 1d
Task 2     :         des4, after des1, 1d
Task 3     :         des5, after des3, 1d
Task 4     :         des6, after des4, 1d
```

```mermaid
classDiagram
Class01 <|-- AveryLongClass : Cool
<<interface>> Class01
Class09 --> C2 : Where am i?
Class09 --* C3
Class09 --|> Class07
Class07 : equals()
Class07 : Object[] elementData
Class01 : size()
Class01 : int chimp
Class01 : int gorilla
class Class10 {
  <<service>>
  int id
  size()
}
```

```mermaid
stateDiagram
[*] --> Idle
Idle --> [*]
Idle --> Moving
Moving --> Idle
Moving --> Crash
Crash --> [*]
```

```mermaid
pie
"Dogs" : 386
"Cats" : 85
"Rats" : 15
```

### Callout

> [!INFO]
> This is an informational callout.

> [!WARNING]
> This is a warning callout.

## Shortcuts

| Shortcut | Action |
|--------|------|
| Ctrl+B | Bold |
| Ctrl+I | Italic |
| Ctrl+K | Link |
| Ctrl+S | Save manually |
| Ctrl+/ | Comment |

---

**Start writing.** ✨

---

## References

> [Markdown cheat sheet](https://markdown.com.cn/cheat-sheet.html)
>
> [Markdown Guide: Basic Syntax](https://www.markdownguide.org/basic-syntax/), published under CC BY-SA 4.0; images in the example site are downloaded locally.
