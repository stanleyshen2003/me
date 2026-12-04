#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

if [ $# -lt 1 ]; then
	echo "Usage: $0 <album-folder-name-or-path>"
	echo "Renames image files in public/albums/<name> (or a given directory) sequentially: 1.ext, 2.ext, ..."
	exit 1
fi

if [ -d "$1" ]; then
	TARGET_DIR="$1"
else
	TARGET_DIR="${REPO_ROOT}/public/albums/$1"
fi

if [ ! -d "$TARGET_DIR" ]; then
	echo "Error: Directory '$TARGET_DIR' does not exist."
	exit 1
fi

cd "$TARGET_DIR"

shopt -s nullglob nocaseglob
files=( *.jpg *.jpeg *.png *.webp )
shopt -u nocaseglob

if [ ${#files[@]} -eq 0 ]; then
	echo "No image files found in '$TARGET_DIR'."
	exit 1
fi

# Sort naturally and rename via temporary prefix to avoid collisions
mapfile -t sorted_files < <(printf '%s\n' "${files[@]}" | sort -V)

i=1
for f in "${sorted_files[@]}"; do
	ext="${f##*.}"
	mv -- "$f" ".tmp_rename_${i}.${ext,,}"
	((i++))
done

i=1
for f in "${sorted_files[@]}"; do
	ext="${f##*.}"
	mv -- ".tmp_rename_${i}.${ext,,}" "${i}.${ext,,}"
	((i++))
done

echo "Renamed ${#sorted_files[@]} files in '$TARGET_DIR'."
