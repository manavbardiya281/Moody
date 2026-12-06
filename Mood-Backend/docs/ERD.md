# ERD & Schema Notes — MoodSync AI v2.0

This file lists primary entities and example DDL snippets. Use this as a starting point for an ER diagram (draw.io / dbdiagram.io) and later refinement.

-- USERS
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(32),
  password VARCHAR(255),
  role VARCHAR(50),
  is_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  profile_image_url VARCHAR(512),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- JOURNALS
CREATE TABLE journals (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  title VARCHAR(255),
  content TEXT,
  mood VARCHAR(50),
  tags VARCHAR(512),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- MOODS
CREATE TABLE moods (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  mood VARCHAR(50),
  emoji VARCHAR(32),
  mood_score INT,
  stress_level INT,
  energy_level INT,
  note TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- AI MEMORY
CREATE TABLE ai_memory (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  memory_type VARCHAR(100),
  external_id VARCHAR(255), -- e.g., journal-123
  summary TEXT,
  metadata JSON,
  embedding_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- AI ROUTER LOGS
CREATE TABLE ai_router_log (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT,
  organisation_id BIGINT,
  model VARCHAR(255),
  cost DECIMAL(10,4),
  tokens_used INT,
  response_time_ms INT,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ORGANISATION / MULTI-TENANT
CREATE TABLE organisations (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  industry VARCHAR(128),
  logo_url VARCHAR(512),
  subscription_plan VARCHAR(128),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE organisation_users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  organisation_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  role VARCHAR(64),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (organisation_id) REFERENCES organisations(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);


Notes
-----
- Vector embeddings will be stored in vector DB; `ai_memory.embedding_id` maps to vector DB id.
- For large enterprise tenants, consider per-tenant schema or separate DB instance.
- Add indices on `created_at`, `user_id`, and `organisation_id` for analytics queries.


