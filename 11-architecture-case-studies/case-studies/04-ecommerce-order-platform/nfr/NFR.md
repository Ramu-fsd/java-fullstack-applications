# Non-Functional Requirements

| Attribute | Design response |\n|---|---|\n| Burst handling | Queue asynchronous downstream work and apply back-pressure |\n| Correctness | Price snapshot, inventory reservation and idempotent payment |\n| Availability | Degrade optional recommendations; protect checkout dependencies |\n| Operability | Track saga age, stuck states, compensation failures and queue lag |
