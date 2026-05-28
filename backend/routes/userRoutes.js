// ─────────────────────────────────────────
// userRoutes.js — User API route definitions
// Maps HTTP methods and URLs to controller functions
// ─────────────────────────────────────────

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// GET all users
router.get('/', userController.getAllUsers);

// GET single user by ID
router.get('/:id', userController.getUserById);

// POST create new user
router.post('/', userController.createUser);

// PUT update existing user
router.put('/:id', userController.updateUser);

// DELETE remove user
router.delete('/:id', userController.deleteUser);

module.exports = router;