#!/usr/bin/env python3
"""
Process photos for an album:
  1. (Optional) Convert source JPG/PNG images to lossy WebP (max width 1200px).
  2. Generate lightweight grid thumbnails under public/albums/<album>/thumbs/ (max width 480px).
  3. Write naturally sorted photo metadata to src/data/myAlbums/<album>.photos.json.

Examples:
  # Generate thumbnails + manifest for existing WebP photos in public/albums/dragon
  python3 scripts/albums/process_album.py --album dragon

  # Import raw photos from a folder, convert to WebP, create thumbnails, and write manifest
  python3 scripts/albums/process_album.py --album kyoto --input ~/Pictures/kyoto
"""

import argparse
import json
import re
from pathlib import Path
from PIL import Image, ImageOps

REPO_ROOT = Path(__file__).resolve().parents[2]
SUPPORTED_SOURCE_EXTS = {".jpg", ".jpeg", ".png", ".webp"}


def natural_sort_key(path: Path):
    return [
        int(part) if part.isdigit() else part.lower()
        for part in re.split(r"(\d+)", path.stem)
    ]


def resize_to_max_width(img: Image.Image, max_width: int) -> Image.Image:
    if img.width <= max_width:
        return img
    scale = max_width / img.width
    new_size = (max_width, max(1, round(img.height * scale)))
    return img.resize(new_size, Image.Resampling.LANCZOS)


def resize_to_max_dim(img: Image.Image, max_dim: int) -> Image.Image:
    longest = max(img.width, img.height)
    if longest <= max_dim:
        return img
    scale = max_dim / longest
    new_size = (max(1, round(img.width * scale)), max(1, round(img.height * scale)))
    return img.resize(new_size, Image.Resampling.LANCZOS)


def save_webp(img: Image.Image, dest: Path, quality: int) -> tuple[int, int]:
    dest.parent.mkdir(parents=True, exist_ok=True)
    # Preserve alpha if present, otherwise convert to RGB for smaller WebP files
    if img.mode not in ("RGB", "RGBA"):
        img = img.convert("RGBA" if "A" in img.getbands() else "RGB")
    img.save(dest, "WEBP", quality=quality, method=6)
    return img.width, img.height


def import_source_images(
    input_dir: Path, album_dir: Path, max_width: int, quality: int
) -> None:
    album_dir.mkdir(parents=True, exist_ok=True)
    sources = sorted(
        (
            p
            for p in input_dir.iterdir()
            if p.is_file() and p.suffix.lower() in SUPPORTED_SOURCE_EXTS
        ),
        key=natural_sort_key,
    )
    if not sources:
        raise SystemExit(f"No supported images found in {input_dir}")

    for src in sources:
        dest = album_dir / f"{src.stem}.webp"
        with Image.open(src) as img:
            img = ImageOps.exif_transpose(img)
            img = resize_to_max_width(img, max_width)
            save_webp(img, dest, quality)
        print(f"Converted {src.name} -> {dest.relative_to(REPO_ROOT)}")


def process_album(
    album_name: str,
    input_dir: Path | None,
    max_width: int,
    thumb_max_dim: int,
    quality: int,
    thumb_quality: int,
) -> None:
    album_dir = REPO_ROOT / "public" / "albums" / album_name
    thumbs_dir = album_dir / "thumbs"
    manifest_path = (
        REPO_ROOT / "src" / "data" / "myAlbums" / f"{album_name}.photos.json"
    )

    if input_dir is not None:
        import_source_images(input_dir, album_dir, max_width, quality)

    if not album_dir.is_dir():
        raise SystemExit(f"Album directory does not exist: {album_dir}")

    webp_files = sorted(
        (
            p
            for p in album_dir.iterdir()
            if p.is_file() and p.suffix.lower() == ".webp"
        ),
        key=natural_sort_key,
    )
    if not webp_files:
        raise SystemExit(f"No .webp images found in {album_dir}")

    thumbs_dir.mkdir(parents=True, exist_ok=True)
    manifest = []

    for webp_path in webp_files:
        with Image.open(webp_path) as img:
            img = ImageOps.exif_transpose(img)
            orig_w, orig_h = img.width, img.height

            thumb_img = resize_to_max_dim(img, thumb_max_dim)
            thumb_path = thumbs_dir / webp_path.name
            thumb_w, thumb_h = save_webp(thumb_img, thumb_path, thumb_quality)

        manifest.append(
            {
                "file": webp_path.name,
                "width": orig_w,
                "height": orig_h,
                "thumbWidth": thumb_w,
                "thumbHeight": thumb_h,
            }
        )

    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(
        json.dumps(manifest, indent="\t") + "\n", encoding="utf-8"
    )

    rep_src = REPO_ROOT / "public" / "albums" / "representative" / f"{album_name}.webp"
    if rep_src.is_file():
        rep_thumb = REPO_ROOT / "public" / "albums" / "representative" / "thumbs" / f"{album_name}.webp"
        with Image.open(rep_src) as rep_img:
            rep_img = ImageOps.exif_transpose(rep_img)
            rep_img = resize_to_max_dim(rep_img, 480)
            save_webp(rep_img, rep_thumb, thumb_quality)
        print(f"Generated representative thumbnail -> {rep_thumb.relative_to(REPO_ROOT)}")

    print(
        f"Processed {len(manifest)} photos for '{album_name}' -> "
        f"{manifest_path.relative_to(REPO_ROOT)}"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Process album images and metadata.")
    parser.add_argument("--album", required=True, help="Album directory name under public/albums/")
    parser.add_argument("--input", type=Path, default=None, help="Optional folder of raw JPG/PNG/WebP images to import")
    parser.add_argument("--max-width", type=int, default=1200, help="Max width for full-size WebP images")
    parser.add_argument("--thumb-max-dim", type=int, default=640, help="Max longest edge (px) for grid thumbnails")
    parser.add_argument("--quality", type=int, default=82, help="Lossy WebP quality for full-size images")
    parser.add_argument("--thumb-quality", type=int, default=72, help="Lossy WebP quality for thumbnails")
    args = parser.parse_args()

    process_album(
        album_name=args.album,
        input_dir=args.input.resolve() if args.input else None,
        max_width=args.max_width,
        thumb_max_dim=args.thumb_max_dim,
        quality=args.quality,
        thumb_quality=args.thumb_quality,
    )


if __name__ == "__main__":
    main()
