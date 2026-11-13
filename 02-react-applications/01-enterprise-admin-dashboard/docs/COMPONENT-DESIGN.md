# Component Design

## Current baseline
- `App`: application shell, navigation, search state and pagination state.
- Metric card: KPI presentation.
- Record table: typed tabular rendering.
- Notice: transient user feedback.

## Recommended decomposition
```text
src/
├── app/
│   ├── AppShell.tsx
│   └── navigation.ts
├── components/
│   ├── MetricCard.tsx
│   ├── DataTable.tsx
│   ├── SearchInput.tsx
│   └── StatusBadge.tsx
├── features/<domain>/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   └── types.ts
├── shared/
└── main.tsx
```

Keep domain behavior inside feature modules. Promote a component to `shared` only when it is genuinely reused and has a stable interface.
