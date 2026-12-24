import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { beforeEach, test } from 'node:test';
import { openDatabase } from '../src/db/connection.js';
import { runMigrations } from '../src/db/migrate.js';

let db;

// Every test starts with a new, empty database in memory.
beforeEach(() => {
  db = openDatabase(':memory:');
  runMigrations(db);
  db.exec(`
    INSERT INTO users (id, name, email, password_hash, role) VALUES
      (1, 'Test Owner', 'owner@example.com', 'x', 'owner'),
      (2, 'Test Customer', 'customer@example.com', 'x', 'customer');
    INSERT INTO salons (id, owner_id, name, city, address, phone) VALUES
      (1, 1, 'Test Salon', 'Prishtina', 'Street 1', '000'),
      (2, 1, 'Other Salon', 'Prishtina', 'Street 2', '000');
    INSERT INTO staff (id, salon_id, display_name) VALUES
      (1, 1, 'Staff One'), (2, 1, 'Staff Two'), (3, 2, 'Other Staff');
    INSERT INTO services (id, salon_id, name, category, price_cents, duration_minutes) VALUES
      (1, 1, 'Gel nails', 'nails', 2000, 60);
  `);
});

function book(changes = {}) {
  const appointment = {
    salon_id: 1,
    staff_id: 1,
    service_id: 1,
    customer_id: 2,
    guest_name: null,
    starts_at: '2027-01-15T09:00:00Z',
    ends_at: '2027-01-15T10:00:00Z',
    price_cents: 2000,
    duration_minutes: 60,
    ...changes,
  };
  const fields = Object.keys(appointment);
  return db
    .prepare(`INSERT INTO appointments (${fields}) VALUES (${fields.map((f) => `@${f}`)})`)
    .run(appointment).lastInsertRowid;
}

const halfPastNine = { starts_at: '2027-01-15T09:30:00Z', ends_at: '2027-01-15T10:30:00Z' };
const tenOClock = { starts_at: '2027-01-15T10:00:00Z', ends_at: '2027-01-15T11:00:00Z' };

test('running migrations twice changes nothing the second time', () => {
  assert.deepEqual(runMigrations(db), []);
});

test('a broken migration saves nothing', () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'beautybook-'));
  fs.writeFileSync(path.join(folder, '999_broken.sql'), 'CREATE TABLE half (id INTEGER); NOT SQL;');
  try {
    assert.throws(() => runMigrations(db, folder), /syntax error/);
    assert.equal(db.prepare("SELECT count(*) FROM sqlite_master WHERE name = 'half'").pluck().get(), 0);
  } finally {
    fs.rmSync(folder, { recursive: true });
  }
});

test('BR-01: overlapping bookings for one employee are refused', () => {
  book();
  assert.throws(() => book(halfPastNine), /BR-01/);
});

test('BR-01: moving a booking onto another one is refused', () => {
  book();
  const second = book(tenOClock);
  assert.throws(
    () =>
      db
        .prepare('UPDATE appointments SET starts_at = @starts_at, ends_at = @ends_at WHERE id = @id')
        .run({ ...halfPastNine, id: second }),
    /BR-01/,
  );
});

test('back-to-back bookings and different employees are allowed', () => {
  book();
  book(tenOClock);
  book({ staff_id: 2 });
});

test('a cancelled time can be booked again, and cannot then be un-cancelled', () => {
  const first = book();
  db.prepare("UPDATE appointments SET status = 'cancelled_by_customer' WHERE id = ?").run(first);
  book();
  assert.throws(
    () => db.prepare("UPDATE appointments SET status = 'confirmed' WHERE id = ?").run(first),
    /BR-01/,
  );
});

test('staff from another salon cannot be booked', () => {
  assert.throws(() => book({ staff_id: 3 }), /FOREIGN KEY/);
});

test('an appointment needs either a customer or a guest, not both or neither', () => {
  assert.throws(() => book({ customer_id: null }), /CHECK/);
  assert.throws(() => book({ guest_name: 'Walk-in' }), /CHECK/);
  book({ customer_id: null, guest_name: 'Walk-in' });
});

test('wrong times are refused', () => {
  assert.throws(() => book({ starts_at: '15/01/2027 09:00' }), /CHECK/);
  assert.throws(() => book({ ends_at: '2027-01-15T09:45:00Z' }), /CHECK/);
});

test('a salon must give a reason when it cancels', () => {
  const id = book();
  assert.throws(
    () => db.prepare("UPDATE appointments SET status = 'cancelled_by_salon' WHERE id = ?").run(id),
    /CHECK/,
  );
});

test('BR-05: only 2, 12 or 24 hour cancellation limits are allowed', () => {
  assert.throws(() => db.exec('UPDATE salons SET cancellation_limit_hours = 5'), /CHECK/);
});

test('BR-12: staff and services with appointments cannot be deleted', () => {
  book();
  assert.throws(() => db.exec('DELETE FROM staff WHERE id = 1'), /FOREIGN KEY/);
  assert.throws(() => db.exec('DELETE FROM services WHERE id = 1'), /FOREIGN KEY/);
});
