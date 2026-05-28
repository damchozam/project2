// ─────────────────────────────────────────
// userModel.js — User database operations
// Contains all SQL queries related to the users table
// ─────────────────────────────────────────

const db = require('../database/db');

// Create users table if it does not already exist
// Called once on server startup
const createUsersTable = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullname TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
};

// Retrieve all users — excludes password for security
const getAllUsers = () =>
  db.prepare('SELECT id, fullname, email, created_at FROM users').all();

// Retrieve a single user by their ID
const getUserById = (id) =>
  db.prepare('SELECT id, fullname, email FROM users WHERE id = ?').get(id);

// Retrieve a user by email — used for login checks
const getUserByEmail = (email) =>
  db.prepare('SELECT * FROM users WHERE email = ?').get(email);

// Insert a new user into the database
const createUser = (fullname, email, password) => {
  return db
    .prepare('INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)')
    .run(fullname, email, password);
};

// Update an existing user's name and email
const updateUser = (id, fullname, email) => {
  return db
    .prepare('UPDATE users SET fullname = ?, email = ? WHERE id = ?')
    .run(fullname, email, id);
};

// Delete a user by their ID
const deleteUser = (id) =>
  db.prepare('DELETE FROM users WHERE id = ?').run(id);

// Export all functions for use in controllers
module.exports = {
  createUsersTable,
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser
};