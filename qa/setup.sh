#!/usr/bin/env bash
set -euo pipefail
test "$GITHUB_REPOSITORY" = "sverza/Brewers-Website-QA"
if [ "$QA_FAULT" = none ]; then exit 0; fi
mkdir -p "$RUNNER_TEMP/qa-shims"
cp qa/gh-shim "$RUNNER_TEMP/qa-shims/gh"
cp qa/git-shim "$RUNNER_TEMP/qa-shims/git"
chmod +x "$RUNNER_TEMP/qa-shims/"*
echo "QA_FAULT=$QA_FAULT" >> "$GITHUB_ENV"
echo "QA_REAL_GH=$(command -v gh)" >> "$GITHUB_ENV"
echo "QA_REAL_GIT=$(command -v git)" >> "$GITHUB_ENV"
echo "$RUNNER_TEMP/qa-shims" >> "$GITHUB_PATH"
