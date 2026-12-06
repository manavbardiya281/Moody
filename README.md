# MoodSync AI — AI-Assisted Mood & Mental Wellness Platform

MoodSync AI is a mobile wellness application designed to help users understand their emotional well-being through mood tracking, personal journaling, wellness insights and activity-based features.

The platform combines a React Native mobile application with a Java Spring Boot backend to provide a foundation for personalised wellness experiences.

## ✨ Key Features

### 1. Mood Tracking
- Record daily moods and emotional states.
- Add personal notes to mood entries.
- Track mood history.
- Review emotional trends over time.

### 2. Personal Journal
- Write and maintain personal journal entries.
- Organise personal reflections.
- Access journal-related summaries.

### 3. AI-Assisted Wellness
- AI service integration for journal summarisation.
- Experimental mood trend estimation.
- Behaviour and wellness analytics.
- AI routing and memory service modules.
- Retrieval-Augmented Generation (RAG) components.

### 4. Analytics & Insights
- Mood trend visualisation.
- Wellness dashboard.
- Mood and stress-related metrics.
- Historical analytics.

### 5. Personal Wellness
- Goal management.
- SOS-related functionality.
- User profile management.
- Notification and device-related modules.

### 6. Additional Backend Modules
- Authentication and refresh-token functionality.
- User and profile management.
- Doctor-related modules.
- Organisation management.
- Audit and administrative services.
- Optional Firebase notification integration.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Mobile Application | React Native, Expo |
| Programming Language | TypeScript |
| Navigation | Expo Router |
| UI & Animation | React Native Reanimated, Lottie |
| Backend | Java 17, Spring Boot |
| Security | Spring Security, JWT |
| Database | MySQL |
| Development Database | H2 |
| Data Access | Spring Data JPA, Hibernate |
| AI Integration | OpenAI API (optional) |
| Vector Search | In-memory vector store / optional Pinecone integration |
| Notifications | Firebase Admin SDK integration |
| API Communication | REST API |

## 🏗️ Project Architecture

```text
MoodSyncAI/
│
├── app/
│   ├── (auth)/
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   ├── onboarding.tsx
│   │   └── forgot-password.tsx
│   │
│   ├── (tabs)/
│   │   ├── home.tsx
│   │   ├── insights.tsx
│   │   ├── journal.tsx
│   │   ├── explore.tsx
│   │   ├── ai.tsx
│   │   └── profile.tsx
│   │
│   ├── settings.tsx
│   ├── notification.tsx
│   └── sos.tsx
│
├── components/
│   ├── buttons/
│   ├── cards/
│   ├── inputs/
│   ├── mood/
│   └── ui/
│
├── src/
│   ├── context/
│   ├── services/
│   ├── storage/
│   └── types/
│
├── constants/
├── hooks/
│
└── Mood-Backend/
    └── src/main/java/
        └── manav/moodbackend/
            ├── config/
            ├── controller/
            ├── dto/
            ├── entity/
            ├── exception/
            ├── repository/
            ├── security/
            └── service/
```

## ⚙️ Installation & Setup

### Prerequisites

Install the following:

- Node.js and npm
- Java JDK 17 or compatible version
- MySQL Server
- Android Studio (for Android emulator)
- Expo Go or an appropriate development build

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/MoodSyncAI.git
cd MoodSyncAI
```

### 2. Configure the database

Create the MySQL database:

```sql
CREATE DATABASE moodsync_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Create a dedicated database user and grant access rather than using the MySQL root account.

### 3. Configure the backend

Open the backend directory:

```bash
cd Mood-Backend
```

Configure the database connection and JWT secret using environment variables.

Required configuration:

```text
DB_URL
DB_USERNAME
DB_PASSWORD
JWT_SECRET
```

Never commit real credentials or API keys.

### 4. Run the Spring Boot backend

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

### 5. Run the mobile application

Open another terminal in the project root:

```bash
npm install
npx expo start
```

For an Android emulator, the development API address is:

```text
http://10.0.2.2:8080/api
```

For a physical Android device, configure the API base URL with your computer's local network IP address. Both devices should be connected to the same Wi-Fi network.

## 🔌 API Modules

The backend includes controllers and service modules for:

- Authentication
- User profiles
- Mood tracking
- Journaling
- AI services
- Analytics
- Goals
- SOS
- Notifications
- Doctor-related operations
- Organisation management
- Administration

Authentication endpoints include:

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
POST /api/auth/logout
```

Mood endpoints include:

```text
POST   /api/moods
GET    /api/moods/today
GET    /api/moods/history
DELETE /api/moods/{id}
```

## 🧠 AI & Wellness Disclaimer

The current mood prediction implementation uses a simple heuristic based on recent mood scores. It is not a clinically validated machine-learning model.

The optional OpenAI integration can summarise journal content. External AI processing should only be enabled with informed user consent and appropriate privacy controls.

MoodSync AI is a personal wellness project. It is not intended to diagnose, treat or replace professional mental healthcare.

## 🔐 Privacy & Security

- Keep passwords, API keys and database credentials outside source control.
- Use secure authentication and authorisation.
- Apply user-specific data access controls.
- Obtain informed consent before processing personal journal or wellness data through external AI services.
- Provide appropriate data deletion and retention controls before production deployment.

## 🚧 Development Status

MoodSync AI is an evolving software project.

The repository contains mobile application screens, backend modules, database integration components and AI-related service implementations.

Some modules require additional integration, testing, security review and production validation.

## 🎯 Future Development

- Improved personalised wellness recommendations.
- Privacy-conscious activity insights.
- Consent-based family wellness sharing.
- Native Android wellness activity integration.
- Better validated mood trend models.
- Expanded notifications and reminders.
- Production-grade security and deployment.
- More comprehensive automated testing.

## 👨‍💻 Project

**Project Name:** MoodSync AI

**Category:** Mobile Application / AI-Assisted Wellness Platform

**Frontend:** React Native + Expo + TypeScript

**Backend:** Java + Spring Boot

**Database:** MySQL

---

*Built as an evolving technology project focused on mood awareness, personal wellness and responsible AI-assisted experiences.*
