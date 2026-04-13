const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./students.db', (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log("Database connected");
    }
});

// Create tables
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT,
        password TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        age INTEGER,
        course TEXT
    )`);
});

module.exports = db;