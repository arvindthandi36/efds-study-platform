#!/bin/bash
# Promote content statuses after a passed verification round.
# Usage: bash tools/promote_statuses.sh
# 1. Page badges: drafted -> reviewed on all year-module pages (they were
#    written with an honest "drafted" badge; verification promotes them).
# 2. Curriculum data statuses via set_content_status.py.
set -e
cd "$(dirname "$0")/.."

for f in content/year-1/*.html content/year-2/*.html content/year-3/*.html; do
  sed -i '' 's/badge status-drafted">Content: drafted/badge status-reviewed">Content: reviewed/' "$f"
done
echo "page badges promoted"

# foundation modules (written + verified as single-page lessons)
FC=$(python3 - << 'EOF'
import re
src = open('data/curriculum.js').read()
print(' '.join(sorted(set(re.findall(r"id: '(fc-[a-z0-9-]+)'", src)))))
EOF
)
python3 tools/set_content_status.py reviewed $FC
python3 tools/set_content_status.py complete fc-integration  # keep the deep module at complete

# year modules -> reviewed (the two reference modules stay complete)
python3 tools/set_content_status.py reviewed --all-year
python3 tools/set_content_status.py complete y2-econometrics-1 y2-corporate-finance-and-capital-markets
echo "curriculum statuses promoted"
