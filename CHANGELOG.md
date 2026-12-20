# Changelog

All notable changes to Dooz are documented here.

## [0.1.0] - 2026-11-28

Initial release of Dooz, a Hugo theme focused on reading and writing.

### Added

- Responsive blog layouts with customizable site colors and multiple Markdown typography styles, selectable per post or site-wide.
- Built-in search, table of contents, comments, and remote announcements.
- Post metadata and archive support for descriptions, tags, categories, cover images, pinned posts, and custom ordering.
- Enhanced code blocks with language detection, copy controls, and collapsing for long code.
- English and Chinese documentation, an example site, and a post archetype to help get started.
- MIT license.

---

# Changelog
This documents important changes to Dooz.

## [0.2.0] - 2026-12-18

Navigation, color themes and full i18n coverage. The `amber` preset was replaced by `delta`, and two new presets ship with dedicated hero images.

### Added

- **Category navigation**: a two-level dropdown in the navbar (first level = top folders under `content/post`, second level = their direct subfolders), ordered by `categoriesOrder` and then by post count. Posts three levels deep are grouped into their second-level category.
- **Sidebar category tree** with tree-style dashed rails on both levels; clicking a first-level item expands it, clicking either level opens the category page. First-level items without children open directly and render no second-level panel.
- **New presets**: `delta` (tactical green, with hero HUD brackets, tick rails, radar, scan band, a page-level gun watermark that follows the pointer, and a crosshair cursor that turns red over clickable elements) and `rose` (floral, with drifting background bubbles).
- **Per-theme hero images** through `heroByTheme`, so each preset can override the home hero picture.
- **`heroTitle`** parameter: the home hero headline is now independent from the site `title` and falls back to it when left empty.
- **Optional theme switcher**: the theme's navbar calls `partials/theme-switcher.html` when that partial exists, so a site or the example site can drop in a demo switcher for color presets and `themeSlim` without patching the theme.
- **English and Chinese i18n** for every UI string in the navbar, category dropdown, footer, announcement bar, Giscus comment preview and theme switcher.

### Changed

- Sidebar blocks (featured, recommended, recent posts, list counts) now share one typography and color scale.
- Mobile navigation: category panels are flattened (first level stacked, second level two per row), and footer link groups follow the same layout as footer social icons.
- Mobile navbar focus states no longer show a white background that merged with light text.
- Category dropdown adds no empty second-level panel, and the first-level box only squares its right edge when a second-level panel is actually present.

### Removed

- The `amber` color preset. Sites using `themeName = "amber"` fall back to the default palette; switch to `delta` or another preset to keep a dark accent.

### Fixed

- Hero subtitle now always reads `slogan`, removing a duplicated `heroSubtitle` key that had no second use case.
- Giscus preview and announcement close button no longer hardcode Chinese in non-Chinese sites.

---

## [0.1.1] - 2026-12-07
### Added
- `demosite` field in `theme.toml` pointing to https://mafool.com

<br/>

## [0.1.0] - 2026-11-28
The first official release of Dooz, a Hugo theme focused on reading and writing.
### Added
- Responsive blog layout, customizable accent color, and multiple Markdown body styles, configurable per post or site-wide.
- Built-in search, table of contents for posts, comments and remote announcements.
- Support for post excerpts, tags, categories, cover images, pinning and custom sorting.
- Code blocks with language detection, one-click copy and collapsible long code.
- English and Chinese documentation, demo site and post templates for quick start.
- Released under the MIT open-source license.
