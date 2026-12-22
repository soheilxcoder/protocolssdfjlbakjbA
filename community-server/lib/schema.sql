CREATE TABLE IF NOT EXISTS users (
  id {PK},
  handle VARCHAR(40) NOT NULL,
  handle_key VARCHAR(40) NOT NULL,
  pass_hash VARCHAR(255) NOT NULL,
  role VARCHAR(10) NOT NULL DEFAULT 'user',
  status VARCHAR(10) NOT NULL DEFAULT 'active',
  ban_reason VARCHAR(255) NULL,
  created_at VARCHAR(19) NOT NULL,
  notif_seen_at VARCHAR(19) NULL,
  UNIQUE (handle_key)
) {ENGINE};

CREATE TABLE IF NOT EXISTS sessions (
  token_hash CHAR(64) NOT NULL PRIMARY KEY,
  user_id INT NOT NULL,
  created_at VARCHAR(19) NOT NULL,
  expires_at VARCHAR(19) NOT NULL
) {ENGINE};

CREATE TABLE IF NOT EXISTS challenges (
  id {PK},
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  protocol_id VARCHAR(40) NULL,
  starts_on VARCHAR(10) NOT NULL,
  ends_on VARCHAR(10) NOT NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'active',
  created_by INT NOT NULL,
  created_at VARCHAR(19) NOT NULL
) {ENGINE};

CREATE TABLE IF NOT EXISTS challenge_members (
  challenge_id INT NOT NULL,
  user_id INT NOT NULL,
  joined_at VARCHAR(19) NOT NULL,
  UNIQUE (challenge_id, user_id)
) {ENGINE};

CREATE TABLE IF NOT EXISTS challenge_checkins (
  challenge_id INT NOT NULL,
  user_id INT NOT NULL,
  day VARCHAR(10) NOT NULL,
  created_at VARCHAR(19) NOT NULL,
  UNIQUE (challenge_id, user_id, day)
) {ENGINE};

CREATE TABLE IF NOT EXISTS posts (
  id {PK},
  user_id INT NOT NULL,
  kind VARCHAR(12) NOT NULL,
  protocol_id VARCHAR(40) NULL,
  challenge_id INT NULL,
  title VARCHAR(160) NOT NULL,
  body TEXT NOT NULL,
  duration_days INT NULL,
  before_avg DECIMAL(3,1) NULL,
  after_avg DECIMAL(3,1) NULL,
  status VARCHAR(12) NOT NULL DEFAULT 'published',
  mod_note VARCHAR(255) NULL,
  done_count INT NOT NULL DEFAULT 0,
  helpful_count INT NOT NULL DEFAULT 0,
  support_count INT NOT NULL DEFAULT 0,
  comment_count INT NOT NULL DEFAULT 0,
  created_at VARCHAR(19) NOT NULL,
  updated_at VARCHAR(19) NOT NULL
) {ENGINE};

CREATE TABLE IF NOT EXISTS comments (
  id {PK},
  post_id INT NOT NULL,
  user_id INT NOT NULL,
  parent_id INT NULL,
  body TEXT NOT NULL,
  status VARCHAR(12) NOT NULL DEFAULT 'published',
  mod_note VARCHAR(255) NULL,
  is_best INT NOT NULL DEFAULT 0,
  done_count INT NOT NULL DEFAULT 0,
  helpful_count INT NOT NULL DEFAULT 0,
  support_count INT NOT NULL DEFAULT 0,
  created_at VARCHAR(19) NOT NULL,
  updated_at VARCHAR(19) NOT NULL
) {ENGINE};

CREATE TABLE IF NOT EXISTS reactions (
  id {PK},
  user_id INT NOT NULL,
  target_type VARCHAR(8) NOT NULL,
  target_id INT NOT NULL,
  kind VARCHAR(10) NOT NULL,
  created_at VARCHAR(19) NOT NULL,
  UNIQUE (user_id, target_type, target_id, kind)
) {ENGINE};

CREATE TABLE IF NOT EXISTS reports (
  id {PK},
  reporter_id INT NOT NULL,
  target_type VARCHAR(8) NOT NULL,
  target_id INT NOT NULL,
  reason VARCHAR(20) NOT NULL,
  note VARCHAR(500) NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'open',
  created_at VARCHAR(19) NOT NULL,
  resolved_at VARCHAR(19) NULL,
  resolved_by INT NULL
) {ENGINE};

CREATE TABLE IF NOT EXISTS blocks (
  blocker_id INT NOT NULL,
  blocked_id INT NOT NULL,
  created_at VARCHAR(19) NOT NULL,
  UNIQUE (blocker_id, blocked_id)
) {ENGINE};

CREATE TABLE IF NOT EXISTS mod_log (
  id {PK},
  mod_id INT NOT NULL,
  target_type VARCHAR(12) NOT NULL,
  target_id INT NOT NULL,
  action VARCHAR(20) NOT NULL,
  reason VARCHAR(255) NULL,
  created_at VARCHAR(19) NOT NULL
) {ENGINE};

CREATE TABLE IF NOT EXISTS rate_events (
  id {PK},
  k VARCHAR(80) NOT NULL,
  act VARCHAR(20) NOT NULL,
  created_at VARCHAR(19) NOT NULL
) {ENGINE};

CREATE INDEX idx_posts_feed ON posts (status, created_at);
CREATE INDEX idx_posts_protocol ON posts (protocol_id, status);
CREATE INDEX idx_posts_user ON posts (user_id);
CREATE INDEX idx_posts_challenge ON posts (challenge_id);
CREATE INDEX idx_comments_post ON comments (post_id, created_at);
CREATE INDEX idx_reactions_target ON reactions (target_type, target_id);
CREATE INDEX idx_reports_target ON reports (target_type, target_id, status);
CREATE INDEX idx_rate ON rate_events (k, act, created_at);
CREATE INDEX idx_sessions_user ON sessions (user_id);

CREATE TABLE IF NOT EXISTS buddies (
  requester_id INT NOT NULL,
  addressee_id INT NOT NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'pending',
  created_at VARCHAR(19) NOT NULL,
  accepted_at VARCHAR(19) NULL,
  UNIQUE (requester_id, addressee_id)
) {ENGINE};
CREATE INDEX idx_buddies_addressee ON buddies (addressee_id, status);
