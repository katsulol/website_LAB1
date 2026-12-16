#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   ./script.sh [commit-message] [remote-url]
# Examples:
#   ./script.sh "Initial commit" https://github.com/username/repo.git
#   ./script.sh "Update paint palette"

COMMIT_MSG="${1:-Update site}"
REMOTE_URL="${2:-}"
BRANCH="main"

# 1. Initialize git repository if not already initialized
if [ ! -d ".git" ]; then
  echo "Initializing git repository..."
  git init -b "$BRANCH"
fi

# 2. Configure remote 'origin' if provided or missing
if ! git remote get-url origin >/dev/null 2>&1; then
  if [ -z "$REMOTE_URL" ]; then
    read -rp "Enter GitHub repository URL (e.g. https://github.com/user/repo.git): " REMOTE_URL
  fi
  if [ -z "$REMOTE_URL" ]; then
    echo "Error: Remote URL is required for the initial push." >&2
    exit 1
  fi
  git remote add origin "$REMOTE_URL"
elif [ -n "$REMOTE_URL" ]; then
  git remote set-url origin "$REMOTE_URL"
fi

# 3. Ensure we are on the target branch
CURRENT_BRANCH="$(git symbolic-ref --short HEAD 2>/dev/null || echo "")"
if [ "$CURRENT_BRANCH" != "$BRANCH" ]; then
  git checkout -B "$BRANCH"
fi

# 4. Stage all files and commit if there are changes
git add .

if git diff --cached --quiet; then
  echo "No new changes to commit."
else
  git commit -m "$COMMIT_MSG"
fi

# 5. Push to GitHub
echo "Pushing to origin/$BRANCH..."
git push -u origin "$BRANCH"
echo "Done."
