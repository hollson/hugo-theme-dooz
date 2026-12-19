---
title: "3D Gaussian Splatting: Turn Photos into 3D Scenes"
slug: "3d-gaussian-splatting"
date: 2026-09-17T10:02:00+08:00
description: "A plain-language explanation of 3D Gaussian Splatting (3DGS): how it reconstructs ordinary photos into a walkable 3D scene, what the pipeline looks like, where it is used, what it still cannot do, and how it compares with NeRF."
keywords: "3D Gaussian Splatting, 3DGS, 3D reconstruction, real-time rendering"
draft: false
hide_toc: false
enable_toc: true
enable_toc_content: false
featured: true
sidebar_position: "right"
author: "Hollson"
cover_image: "/post/3dgs.jpg"
cover_position: "right"
hero_image: "/assets/blog.jpg"
weight: 11
libraries: ["mermaid"]
categories: ["Artificial Intelligence"]
tags: ["3DGS"]
pinned: false
archives: ["2026"]
---

# 3D Gaussian Splatting: Turn Photos into 3D Scenes


> Imagine taking a few hundred photos of a building, and a few minutes later the computer has turned that building into a 3D scene you can spin around and walk through. That is what 3D Gaussian Splatting (3DGS) does.

By the end of this article you will understand four things: what it actually is, how it differs from AI image generation, how photos become a scene step by step, and what it is good at versus what it is not.

---

## 🧭 1. Positioning: this is not AI image generation

Many people hear "Gaussian" and think of AI image generators. It is not that.

3D Gaussian Splatting is a **3D reconstruction and rendering technique**. The problem it solves: **how to capture a real scene in a computer, and then draw it to your screen quickly and convincingly.**

It does use machine learning to tune parameters and improve fidelity, but it is fundamentally different from Stable Diffusion or Midjourney: those "imagine an image out of a text prompt", while this "reconstructs a scene that exists in space from real photographs".

A word on the name: **Gaussian** refers to the Gaussian distribution — picture a blob of fog that is dense in the middle and fades outward; it merely shares a name with the mathematician. **Splatting** means projecting those blobs onto the screen one by one to compose the image.

| | AI image generation (e.g. SD) | 3D Gaussian Splatting |
|---|---|---|
| Input | A text description | A set of real photos |
| Output | A 2D image | An interactive 3D scene |
| Core ability | "Imagine" something from nothing | "Reconstruct" from photos |

```mermaid
flowchart LR
    subgraph L1["AI image generation (e.g. SD)"]
        direction LR
        A1["Input: a text description"] --> A2["Imagine from nothing"] --> A3["Output: a 2D image"]
    end
    subgraph L2["3D Gaussian Splatting"]
        direction LR
        B1["Input: a set of real photos"] --> B2["Reconstruct from photos"] --> B3["Output: interactive 3D scene"]
    end

    style A1 fill:#95A5A6,color:#fff
    style A2 fill:#95A5A6,color:#fff
    style A3 fill:#95A5A6,color:#fff
    style B1 fill:#4A90D9,color:#fff
    style B2 fill:#4A90D9,color:#fff
    style B3 fill:#27AE60,color:#fff
```

<br/>

## 💡 2. So what is it, exactly?

### An analogy: paper lantern versus coloured smoke

A conventional 3D model (a mesh) is like a **paper lantern**: it has a definite shell, an angular surface assembled from triangles.

3D Gaussian Splatting takes a different route. It is closer to scattering **millions of coloured smoke blobs** through space: no shell at all, just blobs packed densely enough to reproduce how the scene looks.

Each "blob" is a 3D Gaussian described by five parameters:

- **Position**: its coordinates in 3D space, deciding where it sits
- **Scale**: its size along three axes — flattened, elongated or round
- **Orientation**: its rotation, deciding which way it tilts
- **Opacity**: how solid or transparent it is; usually dense at the centre and faint at the edges
- **Colour**: and that colour changes with viewing angle (via spherical harmonics) — in plain terms, it records "how the colour shifts as you look from different directions", which is what makes reflective surfaces like walls and metal look right

One more thing worth noting: these blobs **really exist in the file**, each with concrete parameters. That is an "explicit representation" — unlike NeRF, discussed below, which hides the scene inside the weights of a neural network where you can neither see nor touch it.

### Rendering: blobs stacked into an image

When you look at the scene from some angle, what the computer does is quite intuitive:

1. **Project** every blob onto your screen, turning each into an elliptical splat
2. **Sort** them by distance — far ones drawn first, near ones covering them (the same logic as painting the background before the foreground)
3. **Blend** each splat according to its opacity, so semi-transparent parts show through each other

In the end, the colour of each pixel is "voted" by all the blobs covering it.

```mermaid
flowchart LR
    A["Fix the viewing angle"] --> B["Project every blob<br/>into an ellipse on screen"]
    B --> C["Sort by depth<br/>far first, near covers"]
    C --> D["Blend by opacity"]
    D --> E["Pixel colour: the vote of all blobs"]

    style A fill:#4A90D9,color:#fff
    style B fill:#7B68EE,color:#fff
    style C fill:#7B68EE,color:#fff
    style D fill:#7B68EE,color:#fff
    style E fill:#27AE60,color:#fff
```

One addition: the number of blobs is not fixed. During training the software adds and removes them automatically — dense areas such as foliage, railings or textured walls receive more blobs, flat empty areas keep fewer, preserving quality while saving cost.

<br/>

## 🔥 3. Why did it suddenly take off?

Before 3DGS, the best-known alternative was **NeRF** (Neural Radiance Fields). It stores a scene in a neural network with very high fidelity, but it is **slow**: a single frame can take tens of seconds, turning the view means waiting, real-time interaction is out of the question — never mind walking through it in a VR headset.

The breakthrough of 3DGS is **speed**, with little sacrifice in quality:

- **Rendering speed**: tens of frames per second; rotating, zooming and moving all keep up in real time
- **Reconstruction quality**: real scenes are reproduced faithfully, with natural detail and lighting
- **Barrier to entry**: photos are enough; no laser scanner or specialised rig

After the paper was published at SIGGRAPH in August 2023 and open-sourced, it spread quickly through academia and industry. Tooling matured fast, small scenes run on ordinary GPUs, and within a year people were using it for VR scenes, digital twins and even film effects.

It is worth saying that it works best on **static scenes**: the more completely the photos cover every angle, the fewer blind spots and holes remain in the reconstruction.

<br/>

## 🔧 4. How simple is the pipeline?

The whole thing comes down to three steps:

```mermaid
flowchart LR
    A["Multi-view photos<br/>tens to hundreds"] --> B["SfM, a classical method<br/>produces a rough initial scene"]
    B --> C["Differentiable rendering<br/>gradient descent tunes every blob"]
    C --> D["Scene file<br/>.ply / .splat"]
    D --> E["Viewer: rotate, zoom, walk through"]

    style A fill:#4A90D9,color:#fff
    style B fill:#7B68EE,color:#fff
    style C fill:#E67E22,color:#fff
    style D fill:#7B68EE,color:#fff
    style E fill:#27AE60,color:#fff
```

### Step one: shoot

Use a phone or camera to photograph one scene from many angles — tens to hundreds of photos.

A few practical points while shooting:

- **Walk a full circle around the scene**, covering front, back, left, right, high and low — do not shoot from a single direction
- **Let neighbouring photos overlap**, so the software can tell that "these two show the same corner, the same window"
- **Avoid pure mirrors, glass and strong reflections**; these materials are where it struggles most today
- **Keep the scene still** — no people walking through, no leaves swaying, or the reconstruction blurs

### Step two: automatic optimisation

The software first runs a classical method (such as **SfM**, structure from motion) to get a rough initial scene. In plain terms it finds shared features across photos, works out where each photo was taken from and at what angle, and assembles a sparse initial point cloud.

Then **differentiable rendering** keeps adjusting every blob's parameters:

> "The colour of this pixel is wrong right now — how should the blobs nearest to it change so the render matches the real photo more closely?"

This is an optimisation problem: render the current blobs, compare with the real photo, work backwards from the difference to decide how each blob should move, and iterate hundreds or thousands of rounds of gradient descent until it converges.

### Step three: you have a 3D scene

After optimisation you have a scene file made of a great many 3D Gaussians (usually `.ply` or `.splat`), storing each blob's position, size, orientation, opacity and colour. Open it in an official or community viewer and you can rotate, zoom and move through it freely.

On the hardware side, this step is GPU-heavy: small scenes finish on a mainstream consumer GPU, while large, high-fidelity reconstructions need more compute and a longer wait.

<br/>

## ⚠️ 5. What are its weaknesses?

To be honest, 3DGS is not perfect yet:

| Weakness | Explanation |
|---|---|
| **Hard to edit** | A conventional mesh lets you drag vertices, reposition parts and animate; 3DGS blobs cannot be edited directly — moving a chair or changing a wall usually means reshoots or retraining |
| **Memory hungry** | With millions of blobs each storing parameters, scene files often run to tens or hundreds of megabytes, which strains loading and VRAM on large scenes |
| **Not suited to animation** | Character animation and object motion are hard to represent today, far behind skeletal-plus-skinning pipelines |
| **Indoor and reflective scenes are hard** | Mirrors, transparent objects and complex fabrics are still reproduced imperfectly, with blurring and drifting |

Put simply: **it is very good at bringing the real world into the computer, and not yet good at creating worlds inside the computer.**

These weaknesses are exactly where research is concentrated: editable representations, file compression and dynamic scene reconstruction all have promising work, but none is close to mature, general production use.

<br/>

## ⚖️ 6. Compared with its predecessors

| Technique | Core idea | Speed | Quality | Editability |
|---|---|---|---|---|
| **Mesh** | Triangles forming surfaces | ⚡ Fast | Fair (depends on the asset) | ✅ Good |
| **NeRF** | Implicit neural representation | 🐌 Slow | 🎯 Good | ❌ Poor |
| **3DGS** | Explicit stacked Gaussians | ⚡ Fast | 🎯 Good | ❌ Poor |

How to read the three:

- **Mesh**: the best choice for editable digital assets; characters and props in games and animation are almost all meshes, but fine modelling or scanning is expensive
- **NeRF**: seals the scene inside a neural network — high quality, but slow, hard to modify and hard to learn
- **3DGS**: explicit stacked blobs, finding a sweet spot between NeRF's quality and mesh's speed, at the cost of weak editability

Choose between them **by use case** rather than expecting one to replace the others.

<br/>

## 🎯 7. What is it used for?

Directions with real deployments today:

- **Street-view maps**: quickly capture streets, campuses and scenic areas into walkable 3D environments; Google Maps has trialled similar technology in some cities
- **Digital twins**: 3D digital archives of factory floors and buildings for review, presentation and remote inspection
- **VR/AR**: build real-space experiences quickly, saving a great deal of manual modelling
- **Cultural heritage**: record historic buildings, grottoes and artefacts before damage or decay, for later exhibitions and restoration reference
- **Film VFX**: fast 3D reconstruction of live-action sets, assisting set design, shot previews and compositing

<br/>

## 📝 8. In one sentence

> **3D Gaussian Splatting represents a 3D scene as millions of "coloured smoke blobs" that project and blend into an image. Photograph a place and it can be reconstructed, rendering fast enough to feel real — but editing and animation remain weak points.**

It is not a universal tool, but for "reconstructing a real scene quickly" there is currently nothing better. If you want to feel it directly, the most straightforward way is to grab an open-source demo, shoot a set of photos with your own phone and run it once — that will teach you more than ten articles.

---

**References:**

- Kerbl et al., "3D Gaussian Splatting for Real-Time Radiance Field Rendering", SIGGRAPH 2023
- https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/
- https://zhuanlan.zhihu.com/p/679809915

---

*If you found this useful, a like or a share helps. Questions are welcome in the comments.*
