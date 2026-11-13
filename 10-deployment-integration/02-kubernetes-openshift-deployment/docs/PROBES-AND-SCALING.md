# Probes and scaling

- **Startup probe:** use when the application has a long and variable startup period; add it to prevent premature liveness failures.
- **Readiness probe:** indicates whether a pod should receive traffic.
- **Liveness probe:** detects a process that cannot recover without restart; avoid coupling it to every downstream dependency.
- **HPA:** CPU utilization is only one scaling signal. Consider request rate, queue lag, or custom metrics where appropriate.
- **Requests/limits:** size from load-test evidence and observe throttling, OOM kills, and JVM heap/native memory.

Spring Boot Actuator health groups should be enabled for Kubernetes probes in application configuration.
