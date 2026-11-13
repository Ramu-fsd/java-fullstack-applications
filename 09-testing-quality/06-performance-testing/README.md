# k6 performance testing

## Run
Start a local service that exposes `/actuator/health`, then execute:

```bash
k6 run k6/smoke.js
BASE_URL=http://localhost:8080 k6 run k6/load.js
BASE_URL=http://localhost:8080 k6 run k6/spike.js
```

On Windows CMD, set the environment variable for a single command with:
```cmd
set BASE_URL=http://localhost:8080
k6 run k6/load.js
```

These scripts intentionally target a simple health endpoint. Replace it with realistic, authorized business journeys before drawing capacity conclusions.
