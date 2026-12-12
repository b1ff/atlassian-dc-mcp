#!/usr/bin/env bash
set -euo pipefail

# Versioning runs once in publish:ci. Each retry asks npm which packages
# are still missing, including after a partially successful publish.
log=$(mktemp)
trap 'rm -f "$log"' EXIT

for delay in 0 15 45; do
  if (( delay )); then
    echo "Duplicate provenance entry. Retrying unpublished packages in ${delay}s."
    sleep "$delay"
  fi

  if lerna publish from-package --yes --concurrency 1 2>&1 | tee "$log"; then
    exit 0
  else
    status=$?
  fi

  if ! grep -Eq 'TLOG_CREATE_ENTRY_ERROR.*409.*equivalent entry already exists' "$log"; then
    exit "$status"
  fi
done

exit "$status"
