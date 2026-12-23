---
# ===== Basics (required) =====
title: "{{ .Name }}"
slug: "{{ now.Unix }}"                 # URL id, yields /post/<slug>
description: "A line capturing this moment or scene"
keywords: ""                           # Search keywords, comma separated
date: {{ now.Format "2006-01-02T15:04:05Z07:00" }}
draft: true                          # set to false to publish
tags: []                             # e.g. ["Life", "Diary"]
categories: []                       # categories in the sidebar and nav come from the section tree under content/post; categories only decides the archive page a post lands on and must match the post's first directory name

# ===== Optional (uncomment as needed) =====
hero_image: "/post/photo.jpg"        # Keep the file under static/post/ and swap it before publishing
---


Diary posts want honesty rather than rigour. Replace the sample text before publishing.

Today is {{ now.Format "2006-01-02" }}. Fine weather, and a mood worth keeping.

![Morning light](/post/photo.jpg)

<br/>

## 🌤️ 1. The moment

<!-- Two or three sentences on what you see and hear; the more concrete, the better -->

Light falls across the room and the air carries a faint scent. The coffee is still warm. Everything is fine as it is.

> Life is not about waiting for the storm to pass, but learning to dance in the rain.

<br/>

## 💭 2. A thought

No conclusion needed: a thought, a memory, or something small that moved you.

- A line read today
- A small thing seen on the way
- Someone who came to mind

<br/>

## 📷 3. Records

A few photos, if you like, so the memory has something to hold on to. Keep them under `static/post/` and reference `/post/<file>`:

![On the road](/post/photo-2.jpg)

*Captions go below the image, italic and short.*

---

*Written now, kept for later.*
