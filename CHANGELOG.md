# Changelog

Each release lists the main areas of change in one line each; the commit history
keeps the details. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

Reading and navigation on small screens, plus a leaner asset pipeline.

- **Drawer gestures**: phones and tablets open the drawer and the category panel
  with a much shorter swipe, and a quick flick is enough.
- **Figures**: diagrams and display formulas either fit the column or scroll
  inside it, and any figure that scrolls opens full screen with zoom.
- **Mermaid colours**: diagrams that carry their own canvas now render in their
  own palette in dark and light presets alike.
- **Category index**: `/categories/` renders a card grid with post counts.
- **Analytics**: Microsoft Clarity joins Baidu Tongji and GA4.
- **Assets**: one fingerprinted CSS and JS bundle instead of many requests, and
  shared spacing tokens for new components.
- **Category order**: the dropdown, the sidebar and `/categories/` follow the
  `weight` in each category directory's `_index.md`, then the title, at both
  levels; `categoriesOrder` is gone.
- **Author page**: the "About me" card is gone, since `/about/` now covers the
  site itself and the profile page covers the person.
- **About page**: one panel of prose with a larger opening line and hairline
  section rules, no avatar; the email sits on its own line under the links.
- **Hero images**: list pages follow `heroByTheme` at runtime, and a post without
  `hero_image` falls back to its own section's image before the site default.

## [0.3.0] - 2026-12-20

Eight colour presets with their own scenery, a theme switcher, and a flattened
template tree.

- **Presets**: new `navy`, `ocean` and `autumn` scenery, `beacon` and `green`
  replacing `delta` and `terracotta`, and signature details per preset.
- **Theme switcher**: the navbar lists every preset plus `themeSlim` and
  remembers the visitor's choice.
- **Templates**: page-type wrappers collapsed, inline CSS and JS moved into
  `assets/`, dead rules pruned.
- **Example site**: bilingual configuration and content, an author profile page
  and a featured page.
- **Upgrade note**: the old `delta` and `terracotta` keys fall back to the
  default palette, so switch `themeName`.

## [0.2.0] - 2026-12-18

Navigation, colour themes and full i18n coverage.

- **Category navigation**: a two-level navbar dropdown and a sidebar tree, both
  ordered by `categoriesOrder` and then by post count.
- **Hero images**: each preset can override the home hero through `heroByTheme`,
  and the headline is independent of the site title.
- **i18n**: every UI string translated in English and Chinese.
- **Mobile navigation**: flat category panels and no empty second-level panel.

## [0.1.1] - 2026-12-07

- Configurable nav links and category ordering, an archives widget and a
  build-time console banner.
- Demo site address published in the theme metadata.

## [0.1.0] - 2026-11-28

First release of Dooz, a Hugo theme focused on reading and writing.

- Responsive layouts, ten Markdown typography styles selectable per post or
  site-wide, and its own colour presets.
- Search, table of contents, comments and remote announcements.
- Post metadata and archives: descriptions, tags, categories, cover images,
  pinned posts and custom ordering.
- Code blocks with language detection, copy controls and collapsing.
- English and Chinese documentation, an example site and a post archetype.

[Unreleased]: https://github.com/hollson/hugo-theme-dooz/compare/v0.3.0...HEAD
[0.3.0]: https://github.com/hollson/hugo-theme-dooz/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/hollson/hugo-theme-dooz/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/hollson/hugo-theme-dooz/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/hollson/hugo-theme-dooz/releases/tag/v0.1.0
