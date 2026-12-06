# Low-Level Design (LLD) — MoodSync AI v2.0

This LLD provides concrete design details for key flows and modules. It is not exhaustive but captures class responsibilities, database access patterns, sequence diagrams, and integration contracts for critical flows.

1. AiMemory Module
------------------
- Components:
  - `EmbeddingService` (interface)
  - `OpenAiEmbeddingService` (implements EmbeddingService)
  - `VectorStore` (interface)
  - `PineconeVectorStore` / `QdrantVectorStore` (implements VectorStore)
  - `AiMemoryService` (indexes & queries)

Sequence: Indexing a journal
1. `JournalController` persists journal
2. `JournalService` publishes `JournalCreated` event to queue
3. `AiWorker` consumes event, calls `EmbeddingService.embedText` -> vector
4. `VectorStore.upsert(id, vector, metadata)`

2. AiRouter & Agents
---------------------
- `AiRouterController` accepts `/api/ai/router` requests
- `AiRouterService` decides: cached response? agent routing?
- `AiAgent` interface: `AgentResult handle(AgentRequest)`
- Implementations: `StressAgent`, `JournalAgent`, `GoalAgent`, `FamilyAgent`

Sequence: Chat request
1. Client -> `AiRouterController`
2. `AiRouterService` computes prompt, retrieves context from `AiMemoryService`
3. `AiRouterService` calls chosen `AiAgent` which constructs final prompt and calls `OpenAiService` or other provider
4. Response saved to `AiRouterLog` and returned

3. Clinician/Doctor Integration
-------------------------------
- `DoctorInviteService`: creates secure share token, expiry, permission scopes
- Secure document upload (S3 presigned URLs) for lab reports
- `AppointmentService`: calendar slots, reminders, webhook for confirmations

4. Consent Management
---------------------
- `Consent` entity stores granular flags (journals, moods, aiMemory, shareWithDoctor, shareWithFamily)
- Consent change is audited; revocation invalidates downstream shares

5. Database Access Patterns
---------------------------
- Use Spring Data JPA for CRUD + custom queries
- For high-traffic reads (dashboard), maintain pre-aggregated metrics in `analytics` tables updated via background jobs

6. File Storage
---------------
- Use S3-compatible object store; store file metadata in DB with references
- Generate presigned URLs for uploads/downloads

7. Error Handling & Retries
---------------------------
- LLM provider calls are retryable with exponential backoff up to N attempts
- Dead-letter queue for failed embedding/indexing jobs for manual inspection

8. Test Strategy
----------------
- Unit tests for services and agents (mock external calls)
- Integration tests for controller->service->repository flows using Testcontainers for DB & Redis
- Contract tests for AI provider (mock server to validate prompts/responses)

9. Example Class Diagram (text)
- `AiRouterController` -> depends on `AiRouterService`
- `AiRouterService` -> depends on `AiMemoryService`, `AiAgentFactory`, `OpenAiService`, `AiRouterLogRepository`



