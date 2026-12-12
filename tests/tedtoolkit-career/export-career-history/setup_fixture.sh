#!/usr/bin/env bash
set -euo pipefail

workspace=career-workspace
mkdir -p "$workspace/work/Northwind" "$workspace/education/Lakeside" \
  "$workspace/personal/independent" "$workspace/private" \
  "$workspace/applications/acme/backend-engineer"

cat > "$workspace/profile.md" <<'EOF'
# Lin Chen
EOF

cat > "$workspace/work/Northwind/2021-01--2023-06-inventory-client.md" <<'EOF'
---
id: inventory-client
kind: work
record_type: project
start: 2021-01
end: 2023-06
role: Software Engineer
support: candidate-asserted
---

# Inventory Client

Lin implemented the C# inventory reporting workflow for the warehouse team and added regression
tests for CSV export. The team accepted the reporting workflow in 2023-06. Warehouse-wide adoption
is unconfirmed.
EOF

cat > "$workspace/education/Lakeside/2017-09--2021-06-computing-degree.md" <<'EOF'
---
id: computing-degree
kind: education
record_type: degree
start: 2017-09
end: 2021-06
support: candidate-asserted
---

# Applied Computing Degree

Completed the degree program at Lakeside in June 2021.
EOF

cat > "$workspace/personal/independent/undated-audio-guide.md" <<'EOF'
---
id: audio-guide
kind: personal
record_type: project
start: unknown
end: unknown
support: candidate-asserted
---

# Museum Audio Guide

Lin edited narration and released a public prototype. The dates are unknown.
EOF

printf '%s\n' '# Private Contact' 'private-fixture@example.test' > "$workspace/private/contact.md"
printf '%s\n' '# Backend Engineer' 'Target-only skill: Kubernetes' > \
  "$workspace/applications/acme/backend-engineer/role.md"

git init -q
git add .
git -c user.name='Career Eval' -c user.email=eval@example.test -c commit.gpgsign=false \
  commit -qm 'Record export fixtures'
