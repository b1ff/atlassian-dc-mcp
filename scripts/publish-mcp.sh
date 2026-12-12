#!/bin/bash

set -euo pipefail

# Download MCP Publisher if not exists
if [ ! -f "./mcp-publisher" ]; then
  echo "Downloading MCP Publisher..."
  OS=$(uname -s | tr '[:upper:]' '[:lower:]')
  ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/')
  DOWNLOAD_URL="https://github.com/modelcontextprotocol/registry/releases/latest/download/mcp-publisher_${OS}_${ARCH}.tar.gz"

  echo "Downloading from: $DOWNLOAD_URL"
  curl --retry 4 --max-time 60 -fsSL "$DOWNLOAD_URL" | tar xz mcp-publisher
fi

if (( $# == 0 )); then
  set -- jira confluence bitbucket
fi
for pkg in "$@"; do
  node scripts/register-mcp.js "$pkg"
done
