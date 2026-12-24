import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { getDatabasePath, openDatabase } from './connection.js';

const defaultFolder = fileURLToPath(new URL('../../migrations/', import.meta.url));

// Runs every new .sql file in number order and returns the names of those it ran.
export function runMigrations(db, folder = defaultFolder) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
    ) STRICT
  `);

  const alreadyRun = new Set(db.prepare('SELECT name FROM schema_migrations').pluck().all());
  const newFiles = fs
    .readdirSync(folder)
    .filter((name) => name.endsWith('.sql') && !alreadyRun.has(name))
    .sort();

  for (const name of newFiles) {
    const sql = fs.readFileSync(path.join(folder, name), 'utf8');
    // A transaction means all of the file is saved, or none of it.
    db.transaction(() => {
      db.exec(sql);
      db.prepare('INSERT INTO schema_migrations (name) VALUES (?)').run(name);
    })();
  }

  return newFiles;
}

// This part runs only for "npm run db:migrate", not when another file imports this one.
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const db = openDatabase();
  const ran = runMigrations(db);
  db.close();
  console.log(ran.length ? `Applied: ${ran.join(', ')}` : 'The database is already up to date.');
  console.log(`Database: ${getDatabasePath()}`);
}
