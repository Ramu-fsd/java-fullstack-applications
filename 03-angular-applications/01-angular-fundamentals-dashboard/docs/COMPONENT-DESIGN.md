# Component Design

The baseline `AppComponent` is standalone and owns workspace navigation, search, pagination and the sample data view.

Recommended feature-oriented structure:
```text
src/app/
├── core/ (auth, http, layout)
├── shared/ (components, pipes, models)
├── features/<domain>/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── models/
├── app.config.ts
└── app.routes.ts
```

Extract components when they have independent behavior, stable inputs/outputs or meaningful reuse. Keep domain data access in injectable services and use typed DTOs at API boundaries.
