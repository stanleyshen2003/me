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
	echo "Error: Directory '$TARGET_DIR' does not exist." >&2
	exit 1
fi

cd "$TARGET_DIR"

shopt -s nullglob nocaseglob
candidates=( *.jpg *.jpeg *.png *.webp )
shopt -u nocaseglob

files=()
for f in "${candidates[@]}"; do
	if [ -f "$f" ]; then
		files+=( "$f" )
	fi
done

if [ ${#files[@]} -eq 0 ]; then
	echo "No image files found in '$TARGET_DIR'." >&2
	exit 1
fi

# Sort naturally using NUL delimiters to safely handle arbitrary filenames
mapfile -d '' -t sorted_files < <(printf '%s\0' "${files[@]}" | sort -zV)

# Preflight all staging paths before moving any file so rerunning an interrupted rename never overwrites originals
leftover_tmp=( .tmp_rename_* )
if [ ${#leftover_tmp[@]} -gt 0 ]; then
	echo "Error: Found existing staging file(s) (${leftover_tmp[*]}) in '$TARGET_DIR'. Resolve them before rerunning." >&2
	exit 1
fi

staging_files=()
i=1
for f in "${sorted_files[@]}"; do
	ext="${f##*.}"
	tmp_name=".tmp_rename_${i}.${ext,,}"
	if [ -e "$tmp_name" ] || [ -L "$tmp_name" ]; then
		echo "Error: Staging path '$tmp_name' already exists in '$TARGET_DIR'. Aborting." >&2
		exit 1
	fi
	staging_files+=( "$tmp_name" )
	i=$((i + 1))
done

for idx in "${!sorted_files[@]}"; do
	mv -- "${sorted_files[$idx]}" "${staging_files[$idx]}"
done

for idx in "${!sorted_files[@]}"; do
	f="${sorted_files[$idx]}"
	ext="${f##*.}"
	mv -- "${staging_files[$idx]}" "$((idx + 1)).${ext,,}"
done

echo "Renamed ${#sorted_files[@]} files in '$TARGET_DIR'."
