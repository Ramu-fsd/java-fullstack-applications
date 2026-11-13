# Enterprise GenAI RAG Assistant

A grounded enterprise assistant retrieving authorized knowledge before generating answers, with data isolation, evaluation and prompt-injection defenses.

## Architecture components
- Web client and API gateway
- Spring Boot application with Spring AI
- Identity/authorization service
- Document ingestion pipeline
- Object storage and metadata database
- Embedding model endpoint
- pgvector retrieval store
- Amazon Bedrock foundation model
- Evaluation, tracing and feedback pipeline

## Review order
1. `architecture/context.md`
2. `architecture/container-view.md`
3. `architecture/sequence.mmd`
4. `api/API-CONTRACT.md`
5. `nfr/NFR.md`
6. `security/THREAT-MODEL.md`
7. `decisions/` and `operations/RUNBOOK.md`

## Interview prompts
- What is the system of record and who owns each invariant?
- Which calls are synchronous and which are event-driven? Why?
- How do you make retries safe?
- What happens during a partial dependency failure?
- Which NFR is most difficult to satisfy, and what trade-off did you make?
- How would you validate the design before production?
