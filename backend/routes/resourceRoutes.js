// ─────────────────────────────────────────
// resourceRoutes.js — Resource API route definitions
// Maps HTTP methods and URLs to controller functions
// ─────────────────────────────────────────

const express = require('express');
const router = express.Router();
const resourceController = require('../controllers/resourceController');

// GET all resources
router.get('/', resourceController.getAllResources);

// GET single resource by ID
router.get('/:id', resourceController.getResourceById);

// POST create new resource
router.post('/', resourceController.createResource);

// PUT update existing resource
router.put('/:id', resourceController.updateResource);

// DELETE remove resource
router.delete('/:id', resourceController.deleteResource);

module.exports = router;