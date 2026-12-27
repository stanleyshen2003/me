# 🚀 ME

🌐 **Live Demo**: [stanleyshen2003.github.io/me](https://stanleyshen2003.github.io/me)

💻 **Original Repository**: [truethari/reactfolio](https://github.com/truethari/reactfolio)

---

## 🧭 Table of Contents

- [✨ Features Added](#-features-added)
- [⚡ Run Locally](#-run-locally)
- [📝 Add a New Article](#-add-a-new-article)
- [🏞️ Add a New Album](#-add-a-new-album)
- [🤝 Contributing](#-contributing)

---

## ✨ Features Added

- ⚡ **Next.js 16 App Router (Static Export)** – Pre-rendered static HTML per route for GitHub Pages (`out/`) with full SEO metadata, Open Graph, JSON-LD, `sitemap.xml`, and `robots.txt`
- 🐉 **Interactive WebGL Squishy Hero** – Clean-room 64×64 damped spring-wave mesh with reactive face expressions and a pointed, local pull
- 🎯 **Animated Skills Grid** – Widescreen SVG hover animations (Swimming, Badminton, Table Tennis, Tennis, Cello, Coding) with `prefers-reduced-motion` support
- 🌿 **Career Timeline** – Interactive SVG Git Branch Graph timeline with `YYYY.MM` ticks, compact durations, and category filters (`Work`, `Education`, `Publications`)
- 📚 **Publications & Open Source Showcase** – Click-to-inspect publication details modal alongside merged community PRs and project cards
- 🧩 **Zero-Config Markdown Blog** – Drop `.md` files into `src/content/posts/` for automatic static publishing with category filtering, syntax highlighting, callouts, sanitized HTML, image zoom, and sticky TOC
- 📓 **Live Notes** – `/notes/` reads [syhstanley/notes](https://github.com/syhstanley/notes) from GitHub in the browser and shows it in this site's style, with search, tabs, and Mermaid diagrams
- 🌙 **Dark Mode** – Follows the system setting, with a toggle in the top right corner
- 🖼️ **Optimized Album Gallery** – Responsive photo album with 640px WebP thumbnails, lazy fade-in, progressive loading, and lazy lightbox viewer
- 📦 **Automated CD** – GitHub Actions builds and publishes to GitHub Pages automatically on every push to `main`



---

## ⚡ Run Locally

```bash
npm install
npm run dev
```

---

## 📝 Add a New Article

Just create a new `.md` file in `src/content/posts/` (e.g., `src/content/posts/my-new-post.md`) with YAML frontmatter:

```markdown
---
title: "My New Post"
date: "2026-12-04"
category: "Work"
description: "Short summary shown on the article list."
keywords: ["Engineering", "Notes"]
lang: "zh-Hant"
---

## Section Heading

Write regular Markdown (tables, fenced code blocks with copy button, `> [!NOTE]` / `> [!TIP]` / `> [!WARNING]` callouts, `<details>` toggles, and images like `![Caption](/articles/my-folder/pic.webp)`).
```

It is automatically discovered, sorted newest-first, assigned a `/article/<filename>` route, and given a reading time and interactive Table of Contents. Set `draft: true` in frontmatter to hide unpublished drafts.


---

## 🏞️ Add a New Album

Requires **Python 3.10+** and **Pillow 9.1+** (`pip install "Pillow>=9.1"`).

To add a new album:

1. Add a representative cover image into `public/albums/representative/<NAME>.webp` (so the processor can also generate its 480px cover thumbnail)
2. Run the asset processor to convert photos to WebP, generate grid thumbnails, and write sorted photo metadata:
   ```bash
   python3 scripts/albums/process_album.py --album <NAME> --input <RAW_IMAGES_DIR>
   ```
   (If you already have `.webp` files in `public/albums/<NAME>`, omit `--input`. You can also rename photos sequentially first with `bash scripts/albums/rename.sh <NAME>`.)
3. Create your album entry in `src/data/myAlbums/<NAME>.js` importing `./<NAME>.photos.json`
4. Register it in `src/data/albums.js`

---

## 🤝 Contributing

Have cool ideas or spotted something to improve?  
Feel free to [open an issue](https://github.com/stanleyshen2003/me/issues) or fork the project and make it your own!

> Let’s build something awesome together 💡
