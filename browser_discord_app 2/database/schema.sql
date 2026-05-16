CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL
);

CREATE TABLE servers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE channels (
  id SERIAL PRIMARY KEY,
  server_id INTEGER REFERENCES servers(id),
  name TEXT NOT NULL
);

CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  channel_id INTEGER REFERENCES channels(id),
  user_id INTEGER REFERENCES users(id),
  content TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);