import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createApp } from '../src/app.js';
import { openDatabase } from '../src/db/connection.js';

async function getHealth(db) {
  const server = createApp(db).listen(0);
  await once(server, 'listening');
  try {
    const response = await fetch(`http://localhost:${server.address().port}/health`);
    return { code: response.status, body: await response.json() };
  } finally {
    server.close();
  }
}

test('/health answers 200 when the database works', async () => {
  const db = openDatabase(':memory:');
  assert.deepEqual(await getHealth(db), { code: 200, body: { status: 'ok', database: 'ok' } });
  db.close();
});

test('/health answers 503 without details when the database is down', async () => {
  const db = openDatabase(':memory:');
  db.close();
  assert.deepEqual(await getHealth(db), {
    code: 503,
    body: { status: 'error', database: 'unavailable' },
  });
});
