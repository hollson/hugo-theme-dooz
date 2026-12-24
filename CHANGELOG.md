# Changelog

All notable changes to Dooz are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- **Drawer swipe**: on phones and tablets a right swipe anywhere on the page pulls the drawer in and follows the finger (clear of the 24px system back edge), while a quick left swipe opens the category panel directly; inside an open drawer a left swipe pushes it back and release snaps past the halfway point. Horizontal scrollers keep their own swipe, and a swipe never counts as a tap.

### Changed

- **Mobile drawer sizing**: the drawer now keeps a single width (`--drawer-w`: `min(84vw, 320px)` on phones, `min(60vw, 380px)` on tablet portrait) instead of widening from 63vw to 92vw when categories open. The two category columns are one CSS grid with an equal `1fr / 1fr` split and a single-column fallback; a panel with no sub-categories drops the second column entirely instead of leaving an empty strip.

### Fixed

- **Mermaid on phones**: diagrams keep their natural size and scroll inside the figure instead of being squeezed to the viewport, which turned wide or dark-themed diagrams into an unreadable blob. Desktop keeps the previous fit-to-width behaviour.
- **Display math**: `.katex-display` scrolls horizontally, so a long formula no longer widens the page on narrow screens.
- **Mermaid canvas**: a diagram that sets its own `background` in an init directive now gets that canvas painted. Mermaid drops the value, so a dark-theme diagram used to draw light labels over the theme's light card and read as a blur.

### Added

- **Spacing scale**: `--space-1`…`--space-8` (4px base) in `tokens.css`. New components can use it; existing hard-coded values are untouched.
- **Image dimensions**: the `render-image` hook now emits `width`/`height` when the image resolves as a resource, further reducing layout shift. Images under `static/` are unaffected.
- **Category index page**: `/categories/` now renders a card grid of categories with post counts instead of redirecting home. Order follows `categoriesOrder`; the page reuses the standard list skeleton, sidebar included.
- **Microsoft Clarity**: `params.analytics.clarity_project_id` loads Clarity alongside Baidu Tongji and GA4, sharing the same switch and local-preview skip.
- **`noCategories`** i18n key for the empty state.
- **`category-key.html`**: names in `categoriesOrder` are compared with spaces ignored, so a category's display title and its directory name rank the same in the navbar dropdown, the sidebar tree and `/categories/`.

### Changed

- **CSS split by responsibility**: `theme.css` (5171 lines) is now `tokens.css` / `base.css` / `layout.css` / `components.css`. Rules moved verbatim — same selectors, same values, same precedence. Verified two ways: the four files contain exactly the same 740 rule blocks as the original, and the development bundle (unminified) is byte-for-byte identical to a plain concatenation of the eleven sources in order.
- **Bundled assets**: the stylesheets (11 files) and 6 scripts are now concatenated into one fingerprinted CSS and one fingerprinted JS (`resources.Concat`). `<head>` drops from 8 `<link>` to 1 and from 6 `<script>` to 1. Production gzip: CSS 86.6 KB → 62.8 KB, JS 19.1 KB → 8.9 KB.
  - `themes.wx.css` was previously page-conditional; it now ships in the bundle for every page (about 4.4 KB gzip on list pages) in exchange for a single request. Every selector in that file is scoped under `.md-body[data-md-theme]`, so pages without a rendered body are unaffected.
  - The first-paint colour logic of `theme-switcher.js` is inlined in `<head>` so the dark preset no longer flashes; the remaining scripts still run deferred, in their original order. `resources.Concat` inserts a `;` at each script boundary to guard against ASI hazards.
- **Taxonomy page titles** resolve through i18n (`categories`, `tags`, `archives`), so Chinese sites no longer show English plural names in `<title>` and `og:title`.
- **Announcement no longer defaults to jsDelivr**: announcement data now comes from the theme's bundled `assets/announcement.json` and ships with each release. `themeAnnouncementURL` remains as an opt-in override for one-off remote broadcasts. Sites relying on the old default keep working, but announcement updates now follow theme releases. The JSON is served fingerprinted, so editing it also changes its URL; a visitor whose browser already ran today's check may still see the previously cached copy until the next one.

## [0.3.0] - 2026-12-20

Eight colour presets with their own scenery, a theme switcher that ships with
the theme, and a flattened template tree.

### Added

- **Three more presets**, each with its own signature scenery:
  - `navy` — night sea: page-wide twinkling stars, occasional falling meteors, and drifting wave lines in the footer.
  - `ocean` — deep sea: kelp and small fish in the footer, plus a few large fish drifting across the page on a canvas layer.
  - `autumn` — golden autumn: gold header, falling maple and ginkgo leaves, and a footer scene with two hill ridges, a field of wheat and grass waving in a left-to-right wave, a turning windmill, a low moon and a handful of stars under a night sky.
- **`beacon` preset** keeps the tactical decoration set (HUD brackets and ticks on the hero, reticle and radar, scan band, page-level watermark that follows the pointer, crosshair cursor) on a night palette.
- **`green` preset** with bamboo decorations on the hero and bamboo-node dividers.
- **Per-preset signature details** for `purple` (wood-grain footer, gold hairlines, seal mark) and translucent panels for `ocean` and `navy`.
- **Built-in theme switcher**: the navbar lists every colour preset plus `themeSlim`, remembers the visitor's choice and is enabled with `themeSwitcher`.
- **Autumn hero artwork** (`hero-autumn.webp`): layered hills with a maple branch, mapped through `heroByTheme`.
- **`logoFooter`** so the footer can show a logo different from the header.
- **Featured page** and a unified list header shared by all list pages.
- **Author profile page** with a mobile drawer navigation.
- **Fallback search index** so search still works when a site does not generate one.
- **Bilingual example site**: separate English and Chinese config samples, plus complete English content.

### Changed

- Templates flattened: page-type wrappers collapsed, inline CSS and JS moved into `assets/`, dead rules pruned.
- Mobile navigation drawer reworked: explicit close button, category accordion, rounded panels; footer link groups now follow the same layout as footer social icons.
- Home hero image can be overridden per preset through `heroByTheme`.
- Screenshot and thumbnail regenerated; README badges and `theme.toml` metadata refreshed.
- README logo and screenshot now use absolute raw URLs, so the Hugo Themes gallery can render them.
- `theme.toml` tags gain `dark` now that navy, ocean and beacon ship.

### Removed

- The unused `images/themes.jpg`.
- The `delta` and `terracotta` preset keys. Their decoration routes live on as `beacon` and `green`; sites still pointing at the old keys fall back to the default palette, so switch `themeName` after upgrading.

### Fixed

- The theme switcher falls back to the default preset when the stored value is not a known key, instead of leaving every option unselected.
- Category drawer and footer spacing on small screens.

## [0.2.0] - 2026-12-18

Navigation, colour themes and full i18n coverage.

### Added

- **Category navigation**: a two-level dropdown in the navbar (first level = top folders under `content/post`, second level = their direct subfolders), ordered by `categoriesOrder` and then by post count. Posts three levels deep are grouped into their second-level category.
- **Sidebar category tree** with tree-style dashed rails on both levels; clicking a first-level item expands it, clicking either level opens the category page. First-level items without children open directly and render no second-level panel.
- **Per-theme hero images** through `heroByTheme`, so each preset can override the home hero picture.
- **`heroTitle`** parameter: the home hero headline is now independent from the site `title` and falls back to it when left empty.
- **Optional theme switcher**: the navbar calls `partials/theme-switcher.html` when that partial exists, so a site or the example site can drop in a demo switcher for colour presets and `themeSlim` without patching the theme.
- **English and Chinese i18n** for every UI string in the navbar, category dropdown, footer, announcement bar, Giscus comment preview and theme switcher.

### Changed

- Sidebar blocks (featured, recommended, recent posts, list counts) now share one typography and colour scale.
- Mobile navigation: category panels are flattened (first level stacked, second level two per row).
- Category dropdown adds no empty second-level panel, and the first-level box only squares its right edge when a second-level panel is actually present.

### Fixed

- Hero subtitle now always reads `slogan`, removing a duplicated `heroSubtitle` key that had no second use case.
- Giscus preview and announcement close button no longer hardcode Chinese in non-Chinese sites.

## [0.1.1] - 2026-12-07

### Added

- `demosite` field in `theme.toml` pointing to <https://dooz.mafool.com>.
- Configurable nav links, category ordering, archives widget and a build-time console banner.

## [0.1.0] - 2026-11-28

First release of Dooz, a Hugo theme focused on reading and writing.

### Added

- Responsive blog layouts with customizable colours and ten Markdown typography styles, selectable per post or site-wide.
- Built-in search, table of contents, comments and remote announcements.
- Post metadata and archive support for descriptions, tags, categories, cover images, pinned posts and custom ordering.
- Code blocks with language detection, copy controls and collapsing for long code.
- English and Chinese documentation, an example site and a post archetype.
- MIT license.

[0.3.0]: https://github.com/hollson/hugo-theme-dooz/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/hollson/hugo-theme-dooz/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/hollson/hugo-theme-dooz/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/hollson/hugo-theme-dooz/releases/tag/v0.1.0
