# Example API SLI/SLO

Example starting point; set targets from business criticality and measured baselines.

| SLI | Example SLO | Measurement |
|---|---|---|
| Availability | 99.9% monthly | Successful eligible requests / total eligible requests |
| Latency | 95% under 300 ms | Server-side request duration |
| Error rate | Under 0.5% | 5xx and defined application failures / requests |
| Recovery | Restore within 30 minutes | Incident timeline |

Do not use a single health endpoint as a proxy for end-user availability. Exclude planned maintenance only when policy explicitly allows it; track error budgets and alert on burn rate.
