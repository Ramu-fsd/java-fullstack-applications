#!/usr/bin/env sh
set -eu

required_files="
README.md
docs/FRONTEND-BACKEND-INTEGRATION.md
docs/AUTHENTICATION-FLOW.md
architecture/api-integration.mmd
architecture/api-integration.drawio
react/package.json
react/src/App.tsx
angular/examples/employee-api.service.ts
"

for file in $required_files; do
  if [ ! -f "$file" ]; then
    echo "Missing required file: $file" >&2
    exit 1
  fi
done

echo "01-frontend-fundamentals structure check passed."
