#!/usr/bin/env bash
# Legacy entrypoint retained for compatibility.
# This script is intentionally READ-ONLY: it never pushes branches, changes
# branch protection, or grants collaborator permissions.
#
# Usage:
#   bash .github/scripts/push-and-protect.sh
#
# Use reviewed pull requests for branch synchronization. Manage repository
# access separately through an explicit owner-reviewed access-control change.

set -euo pipefail

REPO="pixxelcartel-del/githubPIXELCARTEL"

if ! command -v gh >/dev/null 2>&1; then
  echo "ERROR: GitHub CLI (gh) is required." >&2
  exit 1
fi

echo "PixelCartel — read-only branch protection audit"
echo

gh auth status

echo "Repository permissions:"
gh api "/repos/$REPO" --jq '{
  full_name,
  default_branch,
  permissions: {
    pull: .permissions.pull,
    push: .permissions.push,
    admin: .permissions.admin
  }
}'

echo
for branch in main develop work; do
  echo "Branch: $branch"
  if protection="$(gh api "/repos/$REPO/branches/$branch/protection" 2>/dev/null)"; then
    printf '%s\n' "$protection" | gh api --input - --jq '{
      required_status_checks: (.required_status_checks.contexts // []),
      required_approvals: (.required_pull_request_reviews.required_approving_review_count // 0),
      code_owner_reviews: (.required_pull_request_reviews.require_code_owner_reviews // false),
      enforce_admins: (.enforce_admins.enabled // false),
      allow_force_pushes: (.allow_force_pushes.enabled // false),
      allow_deletions: (.allow_deletions.enabled // false)
    }'
  else
    echo "  No readable protection rule (unprotected branch or insufficient permission)."
  fi
  echo
done

echo "READ-ONLY AUDIT COMPLETE."
echo "No branches were pushed. No protection settings were changed."
echo "No collaborator permissions were granted or modified."
