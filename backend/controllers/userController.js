// ─────────────────────────────────────────
// userController.js — User request handlers
// Handles logic for each user API endpoint
// ─────────────────────────────────────────

const userModel = require('../models/userModel');

// GET /api/users — Returns all users
const getAllUsers = (req, res) => {
  try {
    const users = userModel.getAllUsers();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/users/:id — Returns a single user by ID
const getUserById = (req, res) => {
  try {
    const user = userModel.getUserById(req.params.id);
    // Return 404 if user does not exist
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/users — Creates a new user
const createUser = (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    // Validate required fields
    if (!fullname || !email || !password)
      return res.status(400).json({ success: false, message: 'fullname, email and password are required' });

    const result = userModel.createUser(fullname, email, password);
    res.status(201).json({ success: true, message: 'User created', id: result.lastInsertRowid });
  } catch (error) {
    // Handle duplicate email error from SQLite UNIQUE constraint
    if (error.message.includes('UNIQUE'))
      return res.status(400).json({ success: false, message: 'Email already exists' });
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/users/:id — Updates an existing user
const updateUser = (req, res) => {
  try {
    const { fullname, email } = req.body;

    // Check if user exists before updating
    const existing = userModel.getUserById(req.params.id);
    if (!existing) return res.status(404).json({ success: false, message: 'User not found' });

    userModel.updateUser(req.params.id, fullname, email);
    res.status(200).json({ success: true, message: 'User updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/users/:id — Deletes a user by ID
const deleteUser = (req, res) => {
  try {
    // Check if user exists before deleting
    const existing = userModel.getUserById(req.params.id);
    if (!existing) return res.status(404).json({ success: false, message: 'User not found' });

    userModel.deleteUser(req.params.id);
    res.status(200).json({ success: true, message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };