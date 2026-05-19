const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./leads.db", (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      city TEXT NOT NULL,
      property_type TEXT NOT NULL,
      system_size INTEGER NOT NULL,
      source TEXT NOT NULL,
      status TEXT DEFAULT 'New Lead',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = db;