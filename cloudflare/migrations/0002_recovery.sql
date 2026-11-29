-- Recovery secrets are high-entropy, one-time codes; only their SHA-256 digest is stored.
ALTER TABLE accounts ADD COLUMN recovery_hash TEXT;
CREATE TRIGGER accounts_revoke_sessions_after_password_change
AFTER UPDATE OF password_version ON accounts
WHEN NEW.password_version > OLD.password_version
BEGIN
  DELETE FROM auth_sessions WHERE user_id=NEW.id;
END;
