const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'gym.db');
let db;

function initDatabase() {
  db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS memberships (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number  TEXT UNIQUE NOT NULL,
      plan_id       TEXT NOT NULL,
      plan_name     TEXT NOT NULL,
      amount        INTEGER NOT NULL,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      mp_payment_id TEXT,
      mp_preference_id TEXT,
      status        TEXT NOT NULL DEFAULT 'pending',
      payment_method TEXT NOT NULL DEFAULT 'mercadopago',
      created_at    TEXT DEFAULT (datetime('now')),
      updated_at    TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS trainer_bookings (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number  TEXT UNIQUE NOT NULL,
      sessions      INTEGER NOT NULL DEFAULT 1,
      amount        INTEGER NOT NULL,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      preferred_time TEXT,
      notes         TEXT,
      mp_payment_id TEXT,
      mp_preference_id TEXT,
      status        TEXT NOT NULL DEFAULT 'pending',
      created_at    TEXT DEFAULT (datetime('now')),
      updated_at    TEXT DEFAULT (datetime('now'))
    );
  `);

  console.log('💪 Base de datos lista:', DB_PATH);
  return db;
}

function getDb() {
  if (!db) initDatabase();
  return db;
}

module.exports = { initDatabase, getDb };
