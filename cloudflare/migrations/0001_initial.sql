PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL, salt TEXT NOT NULL, password_version INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL, disabled INTEGER NOT NULL DEFAULT 0 CHECK(disabled IN (0,1))
);
CREATE TABLE IF NOT EXISTS auth_sessions (
  token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS auth_sessions_user ON auth_sessions(user_id);
CREATE INDEX IF NOT EXISTS auth_sessions_expiry ON auth_sessions(expires_at);
CREATE TABLE IF NOT EXISTS auth_attempts (
  bucket TEXT PRIMARY KEY, window_start INTEGER NOT NULL, attempts INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS groups (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, owner_id TEXT NOT NULL REFERENCES accounts(id),
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS memberships (
  group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK(role IN ('admin','director','member','pianist','guitarist','bassist','drummer','lead-vocal','second-vocal','third-vocal')),
  status TEXT NOT NULL CHECK(status IN ('active','pending')),
  created_at INTEGER NOT NULL, PRIMARY KEY(group_id,user_id)
);
CREATE INDEX IF NOT EXISTS memberships_user ON memberships(user_id,status);
CREATE TABLE IF NOT EXISTS invites (
  token_hash TEXT PRIMARY KEY, group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  issuer_id TEXT NOT NULL REFERENCES accounts(id), expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS songs (
  group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE, id TEXT NOT NULL,
  body TEXT NOT NULL CHECK(json_valid(body)), updated_at INTEGER NOT NULL,
  PRIMARY KEY(group_id,id)
);
CREATE TABLE IF NOT EXISTS services (
  group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE, id TEXT NOT NULL,
  body TEXT NOT NULL CHECK(json_valid(body)), updated_at INTEGER NOT NULL,
  PRIMARY KEY(group_id,id)
);
CREATE TABLE IF NOT EXISTS live_sessions (
  group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE, id TEXT NOT NULL,
  song_id TEXT NOT NULL, host_id TEXT NOT NULL REFERENCES accounts(id),
  section INTEGER NOT NULL CHECK(section>=0), line INTEGER NOT NULL CHECK(line>=0),
  revision INTEGER NOT NULL DEFAULT 1, updated_at INTEGER NOT NULL,
  PRIMARY KEY(group_id,id), FOREIGN KEY(group_id,song_id) REFERENCES songs(group_id,id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS live_presence (
  group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE, session_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  client_id TEXT NOT NULL, last_seen INTEGER NOT NULL,
  PRIMARY KEY(group_id,session_id,user_id,client_id)
);
CREATE INDEX IF NOT EXISTS live_presence_age ON live_presence(group_id,session_id,last_seen);
