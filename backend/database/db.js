const Database = require('better-sqlite3');
const path = require('path');

// Permanent database file
const dbPath = path.join(__dirname, 'resources.db');

const db = new Database(dbPath);

module.exports = db;