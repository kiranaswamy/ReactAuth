import sqlite3 from "sqlite3";
import bcrypt from "bcrypt";

const DBSOURCE = "users.db";

const db = new sqlite3.Database(DBSOURCE, async (err) => {
  if (err) {
    console.error(err.message);
    throw err;
  } else {
    console.log("Connected to SQLite database.");
    db.run(
      `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
      )`,
      async (err) => {
        if (err) {
          console.log("Table already exists.");
        } else {
          console.log("Users table created or verified.");

          // Create default user
          const username = "kiran";
          const password = "kiran123";
          const hashedPassword = await bcrypt.hash(password, 10);
          db.run(
            "INSERT OR IGNORE INTO users (username, password) VALUES (?, ?)",
            [username, hashedPassword]
          );
        }
      }
    );
  }
});

export default db;
