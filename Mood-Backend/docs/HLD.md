# High-Level Design (HLD) — MoodSync AI v2.0

Overview
--------
This HLD describes the major components, service boundaries, deployment topology, and integration points for MoodSync AI v2.0. The design supports an incremental migration from a modular monolith to microservices.

Components
----------
1. API Gateway
   - Single entry for mobile/web clients
   - Authentication, rate limiting, SSL termination

2. Auth Service
   - JWT issuance, refresh token rotation, OAuth SSO connectors
   - MFA and session/device management

3. User & Content Service (Monolith or split later)
   - Profiles, Journals, Moods, Files (uploads)

4. AI Service
   - AI Router, AiOrchestrator, Agents
   - AiMemory, Embedding service, VectorStore connector (Pinecone/Qdrant)
   - Cache and AI monitoring

5. Analytics & Reports Service
   - Aggregation pipelines, scheduled report generation, exports

6. Notification Service
   - FCM (Firebase) + push scheduling, email gateways

7. Family & Clinician Service
   - Consent flows, sharing, appointment scheduling, doctor notes

8. Community Service
   - Forums, moderation queue, human review tools

9. Research/Export Service
   - Anonymisation, job-based exports, controlled access

10. Infrastructure Services
   - Redis (cache), RabbitMQ/Kafka (queue), Object storage (S3-compatible), Vector DB (Qdrant/Pinecone)

Data Flow Highlights
--------------------
- User creates journal → Journals persisted → Embeddings job queued → AiMemory indexes embeddings → Weekly RAG jobs run, generate forecast & push notifications.
- User requests AI chat → Router selects agent → Vector retrieval from AiMemory → LLM call → response returned & optionally cached.

Deployment Topology
-------------------
- Kubernetes cluster per environment (dev/stage/prod) with autoscaling
- Managed DB (Postgres) with read replicas; Redis managed cluster
- Vector DB: managed Pinecone or self-hosted Qdrant in separate cluster
- Object storage: AWS S3 or equivalent

Security & Isolation
--------------------
- Network policies between services
- Service-to-service auth via mTLS or signed tokens
- Secrets via vault

Observability
-------------
- Traces via OpenTelemetry
- Metrics to Prometheus
- Dashboards in Grafana
- Logging to Loki or ELK

Migration Strategy (Monolith → Microservices)
---------------------------------------------
Phase 1: Keep modular monolith; extract AI-related modules into an independent JAR and containerize
Phase 2: Split heavy write/read services (Notifications, Analytics)
Phase 3: Gradually move sensitive data stores to per-tenant schemas or separate DBs for large customers

Scaling Considerations
----------------------
- AiService must be horizontally scalable; heavy LLM calls handled by worker pools and rate-limited per-org
- Vector DB capacity planning: embeddings storage grows linearly; budget for downsampling old memories

Appendix: Diagrams
------------------
(For README diagrams, we will export plantuml or draw.io diagrams later.)

