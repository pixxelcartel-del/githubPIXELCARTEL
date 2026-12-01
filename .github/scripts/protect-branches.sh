#!/usr/bin/env bash
# Legacy entrypoint retained for compatibility.
# Branch protection changes are deliberately not automated from this script.
# Use the read-only audit and make protection changes through an owner-reviewed,
# independently approved repository-administration change.

set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
exec bash "$SCRIPT_DIR/push-and-protect.sh" "$@"
