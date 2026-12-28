# CLAUDE.md

Guidance for AI coding assistants working in `stanleyshen2003/me` (personal portfolio, blog, and photo albums).

## Stack & Architecture

- **Framework**: Next.js 16 App Router (`next ^16.5.0`) + React 19 (`react ^19.2.4`), plain JS/JSX (no TypeScript).
- **Static Export**: Configured in `next.config.mjs` with `output: "export"`, `basePath: "/me"`, `trailingSlash: true`, `images: { unoptimized: true }`, and `env.NEXT_PUBLIC_BASE_PATH = "/me"`. Includes `public/.nojekyll` for GitHub Pages.
- **Deployment**: Live at `https://stanleyshen2003.github.io/me/`. `.github/workflows/deploy.yml` (Node 22) runs `npm run deploy` (`npm run build` → `gh-pages -d out -t`) on pushes to `main`.
- **Linting & Formatting**: ESLint 10 flat config in `eslint.config.cjs` (`src/**/*.{js,jsx}`) with `eslint-plugin-react-hooks` (`rules-of-hooks`, `exhaustive-deps`), `eqeqeq`, `no-var`, and `prefer-const`. Code uses tabs (`useTabs: true`, `tabWidth: 4` in `package.json`), PascalCase React components, and `styles/` folders.

## Commands

```bash
npm run dev              # Local Next.js dev server (served under /me/)
npm run build            # Static export to out/
npm run lint             # Run ESLint across src/
npm run deploy           # Build (predeploy) and publish out/ via gh-pages -d out -t

# Album image pipeline (requires Python 3.10+ & Pillow 9.1+):
# Add public/albums/representative/<NAME>.webp first so its cover thumbnail is generated too.
npm run albums:process -- --album <NAME> [--input <RAW_IMAGES_DIR>]
# Equivalent to: python3 scripts/albums/process_album.py --album <NAME> [--input <RAW_DIR>]
```

Always run `npm run lint` and `npm run build` before considering changes complete.

## Key Directories & Data Flow

- **`src/app/`** — App Router routes and global shell:
  - Routes: `/` (`page.jsx`), `/career` (heading `Career Timeline`; `/about` static redirect), `/projects`, `/articles`, `/article/[slug]`, `/albums`, `/album/[slug]`, `/notes` (one note at `/notes/?n=<path>`), plus `not-found.jsx`, `sitemap.js`, and `robots.js`.
  - `layout.jsx` configures Google Fonts (`Heebo`, `Roboto`), FontAwesome (`config.autoAddCss = false`), global metadata (browser title `Stanley's Page`), and persistent `<NavBar />`. All pages share the fixed top-left corner `<Logo width={40} />` on wide viewports (`>1180px`).
- **`src/data/user.js`** — Single source of truth for profile (`main`, `socials`, `homepage`, `about`), `skills`, `education`, `works`, `publications`, `openSource` PRs, `timeline` (Work, Education including K–12 & NYCU IMF/CS, Publications), `certificates`, and `projects`.
- **`src/content/posts/*.md` + `src/content/articles/`** — Zero-config Markdown blog:
  - Drop `.md` files into `src/content/posts/` with YAML frontmatter (`title`, `date`, `category`, `description`, `keywords`, `lang`, optional `slug`, `legacyId`, `draft`).
  - `src/content/articles/index.js` & `frontmatter.js` auto-discover posts, skip `draft: true`, preserve numeric legacy routes (e.g. `/article/1/`) via `legacyId`, sort newest-first, derive categories, and estimate reading time.
  - Rendered by `src/components/articles/MarkdownRenderer.jsx` and `ReadArticleClient.jsx`: GFM tables (`remark-gfm`), callouts (`> [!NOTE|TIP|IMPORTANT|WARNING|CAUTION]`), `<details>` (`rehype-raw` + `rehype-sanitize`), syntax highlighting with copy button (`rehype-highlight` + `github-dark`), heading anchors (`rehype-slug`), lazy `ArticleImageLightbox`, and sticky active-section TOC.
- **`src/config/notes.js`, `src/content/notes/`, `src/components/notes/`** — Notes, read live from another repo:
  - `/notes/` fetches `mkdocs.yml` (its `nav`) and `docs/**/*.md` of `syhstanley/notes` from `raw.githubusercontent.com` in the browser, so a push there shows up without a build here (GitHub caches raw files for 5 minutes). Notes are written and edited in that repo only.
  - `src/content/notes/mkdocs.js` turns MkDocs Material syntax (`!!!` / `???` admonitions, `===` tabs, `#only-light` / `#only-dark` pictures) into what `MarkdownRenderer` accepts. New MkDocs syntax in the notes needs support there.
  - `NoteReader.jsx` reuses `ReadArticleClient`; `Mermaid.jsx` loads `mermaid` only for notes with a diagram.
  - Import `NoteReader` through `prefetch.js` only, so that `/notes/` itself stays without the 150 KB Markdown renderer. Links inside `/notes/` use `NoteLink.jsx`, which fetches the note on hover, touch, or focus and changes `?n=` without asking the router for the page again.
- **`src/data/myAlbums/` + `public/albums/` + `scripts/albums/`** — Photo album pipeline (requires Python 3.10+ & Pillow 9.1+):
  - Place a representative cover at `public/albums/representative/<name>.webp` first, then run `scripts/albums/process_album.py` (and optionally `rename.sh`) to convert images to full-size WebP (default max width 1200px, q=82), generate 640px max-dim WebP grid thumbnails (q=72) in `public/albums/<name>/thumbs/` (plus 480px representative thumbs), prune obsolete thumbnails, and write naturally sorted `src/data/myAlbums/<name>.photos.json` manifests (preserving existing `alt` fields).
  - Register albums in `src/data/albums.js` (re-exported by `src/content/albums/index.js`; supports both `slug` and explicit `legacyId` numeric routes). Rendered by `src/components/albums/ReadAlbumClient.jsx` (`react-photo-album`) with lazy-loaded `AlbumLightbox.jsx` (`yet-another-react-lightbox`).
- **`src/components/homepage/`** — Homepage hero, animated skills, articles, and experience cards:
  - `SquishyHero.jsx`, `squishyEngine.js`, `squishyShaders.js` — Clean-room WebGL 2D damped spring-wave hero of Stanley's face: transparent head-and-shoulders cutouts (1024 px, a power of two for mipmaps) in `public/face/` (`smile`, `shocked`, `daze`, framed alike so crossfades do not jump), mapped to interaction states at the top of `squishyEngine.js`, a pointed local pull that leaves the neck and shoulders still, `"Play my face?"` overlay, and SSR `<img>` fallback.
  - `Skills.jsx` + `skills/` — Full-width widescreen animated SVG scenes (`ChibiStanleyHead` & `MiniDragonBuddy`) triggered on card hover/focus (`prefers-reduced-motion` aware).
- **`src/components/about/AboutTimeline.jsx` + `timelineLayout.js`** — SVG Git Branch Graph timeline with `YYYY.MM` start/end ticks, compact durations (`4m`, `1y 4m`), non-overlapping interval lane placement, two-line aligned card logos, and category filters (`All`, `Work`, `Education`, `Publications`).
- **`src/components/projects/`** — 2-column `Publications.jsx` (accessible detail modal) + `OpenSource.jsx` (thin merged PR rows) above the `AllProjects.jsx` grid.
- **Assets & SEO Utilities**:
  - `src/shared/utils/asset.js` — `withBase(path)` prefixes local paths with `NEXT_PUBLIC_BASE_PATH` (`/me`) while leaving external/data URLs intact.
  - `src/config/site.js` & `src/config/seo.js` — `absoluteUrl`, `getSeoForPage`, and `buildPageMetadata` for canonical URLs, Open Graph, and Twitter cards.
  - `src/components/common/JsonLd.jsx` — JSON-LD structured data injection.

## Conventions & Gotchas

- **Base path prefixing**: Always wrap static `public/` asset URLs with `withBase(...)` so `/me/` works in both `next dev` and GitHub Pages.
- **Link prefetching**: NavBar, article, and album links prefetch their page when visible. Keep links that would bring the Markdown renderer to an unrelated page (such as `HomepageArticle.jsx`) at `prefetch={false}` until hover, touch, or focus.
- **Static export constraints**: No runtime SSR, API routes, or Server Actions. Dynamic routes (`/article/[slug]`, `/album/[slug]`) must export `generateStaticParams()`, and metadata routes (`sitemap.js`, `robots.js`) must export `dynamic = "force-static"`.
- **Sticky positioning & scroll locking**:
  - Keep `html { overflow-y: scroll }` and `body { overflow-x: clip }` (`src/index.css`) — never use `overflow-x: hidden` on `body` (it breaks `position: sticky`).
  - Ensure sticky track parents inside flex/grid layouts use `align-self: stretch` so `position: sticky` has scroll room.
  - When implementing modals or lightboxes, lock overflow on both `document.documentElement` and `document.body` (and restore on unmount/close).
- **Dark mode**: `src/shared/utils/theme.js` sets `data-theme` on `<html>` before first paint (saved choice, else the system setting). Every color must be a custom property from `src/data/styles.css` with a value under `:root[data-theme="dark"]`; do not hard-code light colors in component CSS. Logos and icons need a transparent background; set `invertLogoInDark` on a project whose icon is drawn in black lines.
- **Skill pictures**: the scenes in `src/components/homepage/skills/` keep their light colors in the SVG; the end of each one's CSS file recolors the scenery under `[data-theme="dark"]`.
- **Accessibility & Styling**:
  - Respect `prefers-reduced-motion` for animations and interactive motion.
  - Use WCAG AA contrast CSS custom properties from `src/data/styles.css` (`--primary-color`, `--secondary-color`, `--tertiary-color`, `--link-color`, `--link-hover-color`, etc.).
- **Repository hygiene**:
  - Do not commit planning, scratch, or spec markdown documents.
  - Never place scripts inside `public/` — everything in `public/` is deployed publicly to GitHub Pages.
