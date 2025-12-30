import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'journal.db');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS entries (
    id TEXT PRIMARY KEY,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_created_at ON entries(created_at DESC);
`);

export interface Entry {
  id: string;
  content: string;
  created_at: string;
}

export function getAllEntries(): Entry[] {
  const stmt = db.prepare('SELECT id, content, created_at FROM entries ORDER BY created_at DESC');
  return stmt.all() as Entry[];
}

export function createEntry(id: string, content: string, createdAt: string): Entry {
  const stmt = db.prepare('INSERT INTO entries (id, content, created_at) VALUES (?, ?, ?)');
  stmt.run(id, content, createdAt);
  return { id, content, created_at: createdAt };
}

export default db;
