---
title: "Mermaid and KaTeX Showcase"
subtitle: "Flowcharts, class diagrams, git flow, swimlanes — and math typesetting"
slug: "chart-and-math-showcase"
date: 2026-12-19T10:00:00+08:00
description: "Every chart and formula the theme supports on one page: flowcharts, swimlanes, sequence and class diagrams, state machines, ER diagrams, git flow, Gantt, pie, journey, mindmap, timeline, quadrant, requirement, sankey and XY charts, plus KaTeX matrices, integrals, piecewise functions and aligned equations."
keywords: "Mermaid, KaTeX, diagrams, flowchart, class diagram, git flow, math, theme demo"
hero_image: "/assets/hero-sky.webp"
draft: false
hide_toc: false
enable_toc: true
enable_toc_content: false
author: "Hollson"
libraries: ["mermaid", "katex"]
categories: ["Writing Guides"]
tags: ["markdown"]
series: "主题示例"
archives: ["2026"]
---

# Mermaid and KaTeX Showcase: Chart Types and Math Typesetting

This post does one thing: it lays out every chart the theme can draw and every formula it can typeset, all in one place.

All it takes is `libraries: [mermaid, katex]` in the front matter. After that, `mermaid` code blocks and `$...$` formulas in the body render on their own, with no extra configuration.

<br/>

## 1. Colors and Backgrounds: the init Directive

Every Mermaid diagram accepts an `init` directive on its first line, overriding theme colors, canvas color and connector color for that diagram alone.

### 1.1 Default theme

```mermaid
flowchart LR
    A[Input] --> B[Process] --> C[Output]
```

### 1.2 Custom amber background

```mermaid
%%{init: {"theme":"base","themeVariables":{"background":"#fff8e1","primaryColor":"#ffe082","primaryBorderColor":"#f9a825","primaryTextColor":"#5d4037","lineColor":"#8d6e63","fontFamily":"inherit"}}}%%
flowchart LR
    A[Input] --> B[Process] --> C[Output]
```

### 1.3 Dark theme with a dark canvas

```mermaid
%%{init: {"theme":"dark","themeVariables":{"background":"#1e1e2e","primaryColor":"#313244","primaryBorderColor":"#45475a","primaryTextColor":"#cdd6f4","lineColor":"#89b4fa"}}}%%
flowchart LR
    A[Ingest] --> B[Transform] --> C[Serve]
```

### 1.4 Forest theme

```mermaid
%%{init: {"theme":"forest","themeVariables":{"background":"#f3faf3"}}}%%
flowchart LR
    A[Collect] --> B[Clean] --> C[Store]
```

### 1.5 Orthogonal connectors

```mermaid
%%{init: {"flowchart":{"curve":"step"}}}%%
flowchart LR
    A[Request] --> B{Auth}
    B -->|allow| C[Business logic]
    B -->|deny| D[401]
```

<br/>

## 2. Flowcharts

### 2.1 Decisions and style classes

```mermaid
flowchart TD
    A[Start] --> B{Cache hit}
    B -->|yes| C[Return cached]
    B -->|no| D[Query database]
    D --> E[Write cache]
    E --> C
    C --> F[End]

    classDef ok fill:#27ae60,color:#fff,stroke:#1e8449
    classDef warn fill:#e67e22,color:#fff,stroke:#ca6f1e
    class A,F ok
    class B warn
```

### 2.2 Swimlanes with subgraphs

```mermaid
flowchart LR
    subgraph User
        U1[Place order] --> U2[See result]
    end
    subgraph Gateway
        G1[Auth] --> G2[Rate limit]
    end
    subgraph "Order Service"
        S1[Create order] --> S2[Reserve stock]
        S2 --> S3[Write audit log]
    end
    subgraph Database
        D1[(orders)]
    end
    U1 --> G1
    G2 --> S1
    S3 --> D1
    D1 --> U2
```

### 2.3 Horizontal pipeline

```mermaid
flowchart LR
    A[Collect] --> B[Parse] --> C[Clean] --> D[Model] --> E[Publish]
```

<br/>

## 3. Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant W as Web
    participant A as API
    participant D as Database

    U->>W: Submit order
    activate W
    W->>A: POST /orders
    activate A
    A->>D: INSERT order
    D-->>A: order_id
    alt stock available
        A-->>W: 201 Created
    else out of stock
        A-->>W: 409 Conflict
    end
    deactivate A
    W-->>U: Render result
    deactivate W
    Note over A,D: Stock reservation and insert share one transaction
```

<br/>

## 4. Class Diagram

```mermaid
classDiagram
    class Shape {
        <<abstract>>
        +String name
        +area() double
        +perimeter() double
    }
    class Drawable {
        <<interface>>
        +draw() void
    }
    class Circle {
        -double radius
        +area() double
        +draw() void
    }
    class Square {
        -double side
        +area() double
        +draw() void
    }
    class Canvas {
        +List~Shape~ shapes
        +render() void
    }

    Shape <|-- Circle
    Shape <|-- Square
    Drawable <|.. Circle
    Canvas *-- Shape : composition
    Canvas o-- Drawable : aggregation
    Circle --> Square : dependency
```

Quick reference: `<|--` inheritance, `<|..` implementation, `*--` composition, `o--` aggregation, `-->` association.

<br/>

## 5. State Diagram

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Paid : payment succeeded
    Pending --> Cancelled : timeout / user cancelled
    Paid --> Shipped : picked from warehouse
    Shipped --> Delivered : delivery confirmed
    Paid --> Refunding : refund requested
    Refunding --> Refunded : approved
    Delivered --> [*]
    Cancelled --> [*]
    Refunded --> [*]
```

<br/>

## 6. ER Diagram

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : "included in"

    USER {
        string id PK
        string email
        string nickname
    }
    ORDER {
        string id PK
        string user_id FK
        float total
        string status
    }
    ORDER_ITEM {
        string id PK
        string order_id FK
        string product_id FK
        int quantity
    }
    PRODUCT {
        string id PK
        string title
        float price
    }
```

<br/>

## 7. Git Flow

### 7.1 Trunk with branches

```mermaid
gitGraph
    commit id: "init"
    branch develop
    checkout develop
    commit id: "feat: api"
    branch feature-login
    checkout feature-login
    commit id: "login ui"
    commit id: "login api"
    checkout develop
    merge feature-login
    branch release-1.0
    checkout release-1.0
    commit id: "bump 1.0.0" tag: "v1.0.0"
    checkout main
    merge release-1.0
    commit id: "hotfix" type: HIGHLIGHT
```

### 7.2 Horizontal layout

```mermaid
gitGraph LR:
    commit
    branch feature
    commit
    checkout main
    merge feature
```

<br/>

## 8. Gantt Chart

```mermaid
gantt
    title Release schedule
    dateFormat YYYY-MM-DD
    axisFormat %m-%d
    section Design
        Requirements :a1, 2026-01-05, 5d
        Final mockups :a2, after a1, 4d
    section Build
        Backend APIs :b1, after a2, 8d
        Frontend integration :b2, after b1, 6d
    section Ship
        Regression tests :c1, after b2, 5d
        Public launch :milestone, after c1, 0d
```

<br/>

## 9. Pie Chart

```mermaid
pie showData
    title Chart types used in this post
    "Flowchart" : 32
    "Sequence" : 24
    "Class" : 18
    "Other" : 26
```

<br/>

## 10. User Journey

```mermaid
journey
    title A new reader visits the blog
    section Landing
      Open a search result: 4: Reader
      First paint: 5: Site
    section Reading
      Find an interesting post: 4: Reader
      Jump with the table of contents: 3: Reader
    section Returning
      Subscribe to RSS: 3: Reader
      Come back later: 5: Reader
```

<br/>

## 11. Mindmap

```mermaid
mindmap
  root((Dooz))
    Content
      Markdown
      Code blocks
      Charts
    Reading
      Table of contents
      Search
      Dark mode
    Publishing
      RSS
      Static hosting
```

<br/>

## 12. Timeline

```mermaid
timeline
    title How the theme evolved
    section 2024
        First release : base layout
        Refactor : sidebar and TOC
    section 2025
        Themes : color presets
        Search : client-side full text
    section 2026
        Charts : Mermaid and KaTeX
        Performance : asset splitting
```

<br/>

## 13. Quadrant Chart

```mermaid
quadrantChart
    title Feature priorities
    x-axis low effort --> high effort
    y-axis low value --> high value
    quadrant-1 do now
    quadrant-2 plan it
    quadrant-3 skip
    quadrant-4 easy win
    "Site search": [0.20, 0.86]
    "Dark mode": [0.35, 0.72]
    "Comments": [0.68, 0.55]
    "i18n": [0.85, 0.30]
```

<br/>

## 14. Requirement Diagram

```mermaid
requirementDiagram
    requirement login {
        id: 1
        text: "user must authenticate before checkout"
        risk: high
        verifymethod: test
    }
    requirement rate_limit {
        id: 2
        text: "at most 20 requests per second"
        risk: medium
        verifymethod: analysis
    }
    element gateway {
        type: simulation
    }
    element authservice {
        type: simulation
    }
    gateway - satisfies -> rate_limit
    authservice - satisfies -> login
```

<br/>

## 15. Sankey Diagram

```mermaid
sankey-beta

Solar,Home,32
Solar,Grid,18
Wind,Grid,44
Grid,Home,26
Grid,Industry,36
```

<br/>

## 16. XY Chart

```mermaid
xychart-beta
    title "Monthly visits"
    x-axis ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
    y-axis "Visits" 0 --> 1200
    bar [320, 480, 560, 720, 940, 1080]
    line [320, 480, 560, 720, 940, 1080]
```

<br/>

## 17. KaTeX

### 17.1 Inline math

Mass–energy equivalence $E = mc^2$ and Euler's identity $e^{i\pi} + 1 = 0$ both sit inline in a sentence.

### 17.2 Fractions, roots, sub- and superscripts

$$
\frac{a}{b} \qquad \sqrt[n]{x} \qquad x_{i}^{2} \qquad \frac{\partial^2 u}{\partial t^2}
$$

### 17.3 Sums, integrals and limits

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$

$$
\int_{-\infty}^{\infty} e^{-x^2}\,\mathrm{d}x = \sqrt{\pi}
$$

$$
\lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^{n} = e
$$

### 17.4 Matrices and determinants

$$
\mathbf{A} =
\begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix}
$$

$$
\det(\mathbf{A}) =
\begin{vmatrix}
a & b \\
c & d
\end{vmatrix}
= ad - bc
$$

### 17.5 Piecewise functions

$$
f(x) =
\begin{cases}
x^{2}, & x \ge 0 \\
-x, & x < 0
\end{cases}
$$

### 17.6 Multi-line alignment

$$
\begin{aligned}
\nabla \cdot \mathbf{E} &= \frac{\rho}{\varepsilon_0} \\
\nabla \cdot \mathbf{B} &= 0 \\
\nabla \times \mathbf{E} &= -\frac{\partial \mathbf{B}}{\partial t} \\
\nabla \times \mathbf{B} &= \mu_0\mathbf{J} + \mu_0\varepsilon_0\frac{\partial \mathbf{E}}{\partial t}
\end{aligned}
$$

### 17.7 Probability and statistics

$$
P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}
\qquad
\mathbb{E}[X] = \sum_{i} x_i p_i
\qquad
\mathrm{Var}(X) = \mathbb{E}[X^2] - \left(\mathbb{E}[X]\right)^2
$$

### 17.8 Fourier transform and norms

$$
\hat{f}(\xi) = \int_{-\infty}^{\infty} f(x)\, e^{-2\pi i x \xi}\,\mathrm{d}x
\qquad
\lVert x \rVert_2 = \sqrt{\sum_{i=1}^{n} x_i^{2}}
$$

### 17.9 Fonts and colors

$$
\mathsf{Sans}\quad \mathtt{mono}\quad \mathfrak{Fraktur}\quad \mathcal{Calligraphy}\quad \boldsymbol{\beta}
$$

$$
\color{#e67e22}{\text{highlight}}\quad \color{#27ae60}{g(x) = x^{2}}\quad \color{#2980b9}{h(x) = \sin x}
$$

### 17.10 Symbol cheat sheet

$$
\alpha\ \beta\ \gamma\ \Delta\ \theta\ \lambda\ \mu\ \pi\ \sigma\ \omega
\quad
\forall\ \exists\ \in\ \notin\ \subseteq\ \cup\ \cap\ \varnothing
\quad
\leq\ \geq\ \neq\ \approx\ \equiv\ \propto\ \Rightarrow\ \Leftrightarrow
$$

<br/>

## 18. Wrap-up

- Every `mermaid` block can be colored on its own: put `%%{init: {...}}%%` on the first line
- `theme` accepts `default`, `base`, `dark`, `forest` and `neutral`; `themeVariables` goes down to borders, connectors and fonts
- `flowchart.curve` controls connector shape: `basis` for smooth, `linear` for straight, `step` for orthogonal
- KaTeX handles `$...$` inline and `$$...$$` block math, including matrices, cases, alignment and colors

For a new diagram, copy the matching block from the [Mermaid docs](https://mermaid.js.org/) and swap in your own content.
