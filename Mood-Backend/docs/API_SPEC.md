# API Specification — MoodSync AI v2.0

This API spec provides canonical endpoints and request/response patterns for the core services. Use this as the base for an OpenAPI/Swagger specification to be generated later.

Authentication
--------------
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
POST /api/auth/logout

Headers: Authorization: Bearer <jwt>

User & Profile
--------------
GET /api/users/profile
PUT /api/users/profile
POST /api/users/profile/image  (multipart / presigned upload)

Journals
--------
POST /api/journals
GET /api/journals?userId={id}&page={p}&size={s}
GET /api/journals/{id}
PUT /api/journals/{id}
DELETE /api/journals/{id}
GET /api/journals/search?q={query}&topK={k}

Moods
-----
POST /api/moods
GET /api/moods/today
GET /api/moods/history?userId={id}&from={}&to={}
DELETE /api/moods/{id}

AI Router & Memory
------------------
POST /api/ai/router
  body: { userId, mode: (agent|chat|summarize), agent: (stress|journal|goal), payload }
GET /api/ai/memory?userId={id}&limit=20
POST /api/ai/search { query, userId, topK }

Organisation & Enterprise
-------------------------
POST /api/organisation
GET /api/organisation/{id}
POST /api/organisation/{id}/users
GET /api/organisation/{id}/dashboard

Notifications & Device
----------------------
POST /api/devices/register { deviceToken, platform }
POST /api/notifications/send { userId, title, body, data }
GET /api/notifications?userId={}
PUT /api/notifications/read/{id}

Clinician/Doctor
----------------
POST /api/doctor/invite { userId, doctorEmail, permissions }
GET /api/doctor/patients?doctorId={}
GET /api/doctor/patient/{id}
POST /api/doctor/notes { patientId, note }
POST /api/doctor/appointment { patientId, doctorId, timeslot }

Community & Moderation
----------------------
POST /api/community/posts
GET /api/community/posts?groupId={}
POST /api/community/posts/{id}/report
GET /api/moderation/queue
POST /api/moderation/resolve { itemId, action }

Research & Export
-----------------
POST /api/research/export { query, period, anonymize:true }
GET /api/research/exports/{id}

Admin & Monitoring
------------------
GET /api/admin/ai/metrics?from=&to=
GET /api/admin/users?query=
GET /api/admin/health

Notes and Patterns
------------------
- All POST payloads and responses will adhere to JSON API conventions and will use standard HTTP status codes.
- Use paginated endpoints with `page` & `size` query params; responses include `total` & `page` metadata.
- For file uploads, prefer presigned S3 uploads; server receives metadata only.
- APIs that call external LLMs must accept a `consent` flag. If not set, PII must be stripped from content before sending.

OpenAPI
-------
Generate from this spec into `docs/openapi.yaml` (next step). Use Springdoc OpenAPI for auto-generated live docs.


