import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import '../env.js';

const backendFolder = fileURLToPath(new URL('../../', import.meta.url));

// A relative DATABASE_PATH always starts from the backend folder.
export function getDatabasePath() {
  return path.resolve(backendFolder, process.env.DATABASE_PATH || 'data/beautybook.db');
}

export function openDatabase(filePath = getDatabasePath()) {
  const db = new Database(filePath);
  // SQLite ignores links between tables unless this is switched on every time.
  db.pragma('foreign_keys = ON');
  // Lets the app read and write at the same time.
  db.pragma('journal_mode = WAL');
  return db;
}
