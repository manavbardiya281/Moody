# Product Roadmap — MoodSync AI v2.0+ (Versioned Releases)

This roadmap maps the phases you specified into release-oriented versions and milestones.

Versioning (Major releases)
- v1.0: Core mobile + backend (complete)
- v1.1: Notifications, WebSocket, RAG basic
- v1.5: Multi-tenant + Admin portal
- v2.0: AI Healthcare & Preventive Wellness Platform (this document)
- v2.1: Enterprise features & compliance
- v3.0: Global AI Platform + Marketplace

v2.0 (Months 4–6) — Major pillars
- Phase 13 (Digital Twin AI): index memory, weekly forecasts, predictions
- Phase 14 (AI Therapy Assistant): agent framework and first agents
- Phase 15 (Smart Hospital Integration): clinician flows & secure sharing
- Phase 16 (Mental Wellness Community): moderated community features
- Phase 17 (AI Research Platform): anonymised data export flows

Milestones & Suggested Sprint Plan (12-week cadence)
- Sprint 1 (Weeks 1–2): Finalise SRS, HLD, infra plan, create `ai-memory` POC
- Sprint 2 (Weeks 3–4): Agent framework + StressAgent + JournalAgent POC
- Sprint 3 (Weeks 5–6): Clinician integration (invite, share, appointment) + secure uploads
- Sprint 4 (Weeks 7–8): Community MVP + moderation workflow
- Sprint 5 (Weeks 9–10): Research export pipeline + analytics dashboards
- Sprint 6 (Weeks 11–12): Hardening, compliance audit, performance testing, docs

Success Metrics
- User engagement: DAU/MAU increase 2x with AI features
- AI usage: average AI interactions per active user > 3/week (Premium)
- Enterprise adoption: 5 pilot organisations onboarded in 6 months
- Reliability: 99.9% uptime, mean response < 300ms for non-AI APIs

Key Infrastructure Decisions
- Vector DB: start with Pinecone (managed) or Qdrant self-hosted
- LLM providers: multi-provider strategy with costing sensors
- Orchestration: Kubernetes + Helm charts
- Observability: OpenTelemetry, Prometheus, Grafana

Dependencies & Risks
- Provider cost risk (LLM usage) — mitigate with caching & prompt compression
- Data privacy risk — strict consent & audit trail mandatory
- Vector DB vendor lock-in — maintain VectorStore abstraction

Next immediate deliverable
- Create an OpenAPI skeleton and full SRS/HLD/LLD (done) followed by:
  - `docs/openapi.yaml` auto-generated from `API_SPEC.md`
  - `infra/Dockerfile` and `k8s/helm` starter charts
  - `ci/github-actions.yml` CI template to build, test, and run security checks


