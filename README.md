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

- 📦 **CD Integration** – GitHub Pages deploys on every push
- 🎨 **Responsive Layout Fixes** – Smoother and cleaner CSS styling
- 📱 **Article Categories** – Articles now support categorization
- 🧩 **Markdown Blog Engine** – Drop `.md` files into `src/content/posts/` for automatic publishing with Modern Dev Blog styling, syntax highlighting, callouts, and sticky TOC
- 🖼️ **Album Gallery** – Responsive photo album with thumbnails, lazy fade-in, progressive loading, and lightbox viewer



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

To add a new album:

1. Run the asset processor to convert photos to WebP, generate grid thumbnails, and write sorted photo metadata:
   ```bash
   python3 scripts/albums/process_album.py --album <NAME> --input <RAW_IMAGES_DIR>
   ```
   (If you already have `.webp` files in `public/albums/<NAME>`, omit `--input`. You can also rename photos sequentially first with `bash scripts/albums/rename.sh <NAME>`.)
2. Add a representative cover image into `public/albums/representative/<NAME>.webp`
3. Create your album entry in `src/data/myAlbums/<NAME>.js` importing `./<NAME>.photos.json`
4. Register it in `src/data/albums.js`

---

## 🤝 Contributing

Have cool ideas or spotted something to improve?  
Feel free to [open an issue](https://github.com/stanleyshen2003/me/issues) or fork the project and make it your own!

> Let’s build something awesome together 💡
