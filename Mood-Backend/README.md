# Mood-Backend

Development README — convert to MySQL and run locally

## Create MySQL database

Run the following in your MySQL server:

```sql
CREATE DATABASE moodsync_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- optionally create a dedicated user
-- CREATE USER 'moodsync'@'localhost' IDENTIFIED BY 'your_password';
-- GRANT ALL PRIVILEGES ON moodsync_db.* TO 'moodsync'@'localhost';
```

Update `src/main/resources/application.properties` with your DB credentials (username/password).

## Run locally (MySQL)

Build and run:

```powershell
cd "C:\Users\Manav\GitHub\hotel\Mood-Backend"
.\mvnw.cmd -DskipTests package
.\mvnw.cmd spring-boot:run
```

The app will start on port 8080 by default. Auth endpoints:

- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/refresh
- POST /api/auth/logout

## Development/test notes
- Tests use H2 in-memory database (see `src/test/resources/application.properties`).
- For local quick runs without MySQL, you can temporarily change datasource to H2 or run tests with `mvn test`.

## File uploads
Uploaded profile images are stored under the `uploads/` directory and served at `/uploads/**`.

## Optional integrations (OpenAI embeddings, Pinecone, Firebase)

This project can optionally integrate with OpenAI embeddings + a Pinecone vector index, and with Firebase Cloud Messaging for real push notifications.

Environment variables / properties:

- `OPENAI_API_KEY` — required for OpenAI embedding and summarization features.
- `PINECONE_API_URL` — full Pinecone index base URL (e.g. `https://<index>-<project>.svc.us-east1.pinecone.io`). If set, the app will try to use Pinecone as the vector store.
- `PINECONE_API_KEY` — API key for Pinecone.
- `FIREBASE_SERVICE_ACCOUNT` — path to a Firebase service account JSON file. If provided (or set via system property `firebase.service.account`) the app will initialize the Firebase Admin SDK and send FCM messages.

Example (PowerShell):

```powershell
# Set env vars for the current session
$env:OPENAI_API_KEY = "sk_..."
$env:PINECONE_API_URL = "https://your-index.svc.us-east1.pinecone.io"
$env:PINECONE_API_KEY = "pc_..."
$env:FIREBASE_SERVICE_ACCOUNT = "C:\path\to\firebase-service-account.json"

# Build and run
.\mvnw.cmd -DskipTests package
.\mvnw.cmd spring-boot:run
```

If the optional env vars are not set the application will fall back to an in-memory vector store and will skip sending push notifications.

