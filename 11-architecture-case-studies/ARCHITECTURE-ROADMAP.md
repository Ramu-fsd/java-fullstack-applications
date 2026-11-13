# Architecture Roadmap

## Recommended review sequence
1. Understand business capabilities, actors, critical journeys and data ownership.
2. Establish quality attributes: availability, latency, throughput, consistency, security, recoverability and operability.
3. Define system context and container boundaries.
4. Define API/event contracts and ownership.
5. Record consequential trade-offs as Architecture Decision Records (ADRs).
6. Threat-model trust boundaries and sensitive data flows.
7. Design deployment, observability, backup/restore and incident response.
8. Validate assumptions with load, failure-injection and security testing.

## Architecture review questions
- What is the system's source of truth for each business entity?
- Which operations require strong consistency and which tolerate eventual consistency?
- How are retries made safe?
- What happens when a dependency is slow, unavailable or returns an ambiguous outcome?
- How are schema and API changes rolled out compatibly?
- How are secrets, certificates and signing keys rotated?
- Can the service be restored to a known-good state and how is recovery verified?
- Which SLI/SLOs reflect customer experience?

## Suggested interview presentation
Use a 10–15 minute narrative: business problem → requirements and constraints → context/container diagram → critical sequence → data consistency → security → NFRs → failure modes → trade-offs → rollout and operations.
