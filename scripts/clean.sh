#!/usr/bin/env bash
set -eu

root="$(cd "$(dirname "$0")/.." && pwd)"

cache_directories=".next out .turbo coverage .vitest"

remove_directory() {
  name="$1"
  target_path="$root/$name"

  if rm -rf "$target_path"; then
    echo "Removed $name"
  else
    echo "Failed to remove $name" >&2
    exit 1
  fi
}

clean_cache() {
  for directory in $cache_directories; do
    remove_directory "$directory"
  done
}

clean_node() {
  remove_directory node_modules
}

clean_all() {
  clean_cache
  clean_node
}

if [ $# -eq 0 ]; then
  clean_all
  exit 0
fi

case "$1" in
  node)
    clean_node
    ;;
  *)
    echo "Unknown clean target: $1" >&2
    echo "Available targets: node" >&2
    exit 1
    ;;
esac
