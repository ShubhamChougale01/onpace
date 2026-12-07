#!/usr/bin/env bash
# Fails if anything we ship references the original company (rebrand rule). Patterns: scripts/banned-strings.txt.
# Scans backend + frontend (incl. public assets and the built dist/ when present), scripts, and the root docs/config.
# The source-research material (go-logistics/, doc/, app/ legacy reference) is intentionally out of scope.
cd "$(dirname "$0")/.." || exit 1
status=0
targets=(backend frontend scripts Makefile README.md docker-compose.yml .env.example)
excludes=(--exclude-dir=node_modules --exclude-dir=.venv --exclude-dir=__pycache__ --exclude-dir=test-results --exclude-dir=playwright-report
  --exclude-dir=.pytest_cache --exclude-dir=.mypy_cache --exclude-dir=.ruff_cache --exclude='*.db' --exclude=banned-strings.txt --exclude=package-lock.json)
while IFS= read -r pat; do
  [ -z "$pat" ] && continue
  case "$pat" in \#*) continue;; esac
  hits=$(grep -rIniE "${excludes[@]}" -- "$pat" "${targets[@]}" 2>/dev/null)
  if [ -n "$hits" ]; then echo "BANNED '$pat':"; echo "$hits"; status=1; fi
done < scripts/banned-strings.txt
[ $status -eq 0 ] && echo "banned-strings: clean"
exit $status
