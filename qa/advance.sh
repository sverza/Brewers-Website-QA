#!/usr/bin/env bash
set -euo pipefail
test "$GITHUB_REPOSITORY" = "sverza/Brewers-Website-QA"
marker="$RUNNER_TEMP/qa-advanced"
[ ! -e "$marker" ] || exit 0
touch "$marker"
dir="$RUNNER_TEMP/qa-writer"
"$QA_REAL_GIT" fetch --no-tags origin main
"$QA_REAL_GIT" worktree add --detach "$dir" FETCH_HEAD
mkdir -p "$dir/qa-events"
echo "synthetic external writer $GITHUB_RUN_ID" > "$dir/qa-events/writer-$GITHUB_RUN_ID.txt"
"$QA_REAL_GIT" -C "$dir" add qa-events
"$QA_REAL_GIT" -C "$dir" -c user.name='github-actions[bot]' -c user.email='github-actions[bot]@users.noreply.github.com' commit -m 'QA synthetic concurrent bot write [skip ci]'
"$QA_REAL_GIT" -C "$dir" push origin HEAD:main
"$QA_REAL_GIT" worktree remove "$dir"
