# OpenShift operations notes

- Prefer Routes for external HTTP exposure when using the OpenShift router.
- Confirm SCC constraints; avoid hard-coded `runAsUser` values that conflict with namespace-assigned UIDs.
- Use ImageStreams only when they are part of the organization's image lifecycle.
- Manage secrets through approved Vault/External Secrets integrations.
- Configure requests/limits, probes, topology spread, disruption budgets, and network policies.
- Use `oc rollout status`, `oc describe pod`, `oc logs`, and events to troubleshoot rollout failures.
