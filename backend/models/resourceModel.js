// ─────────────────────────────────────────
// resourceModel.js — Resource database operations
// ─────────────────────────────────────────

const db = require('../database/db');

// Create resources table
const createResourcesTable = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS resources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      category TEXT NOT NULL,
      file_url TEXT NOT NULL,
      file_name TEXT,
      subject TEXT,
      uploaded_by INTEGER NOT NULL,
      is_favorite INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (uploaded_by) REFERENCES users(id)
    )
  `);
};

// Get all resources
const getAllResources = () => {
  return db.prepare(`
    SELECT resources.*, users.fullname as uploader_name
    FROM resources
    LEFT JOIN users ON resources.uploaded_by = users.id
    ORDER BY resources.created_at DESC
  `).all();
};

// Get single resource
const getResourceById = (id) => {
  return db.prepare(`
    SELECT resources.*, users.fullname as uploader_name
    FROM resources
    LEFT JOIN users ON resources.uploaded_by = users.id
    WHERE resources.id = ?
  `).get(id);
};

// Create resource
const createResource = (
  title,
  description,
  category,
  file_url,
  uploaded_by,
  subject,
  file_name
) => {
  return db.prepare(`
    INSERT INTO resources
    (
      title,
      description,
      category,
      file_url,
      uploaded_by,
      subject,
      file_name
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    title,
    description,
    category,
    file_url,
    uploaded_by,
    subject,
    file_name
  );
};

// Update resource
const updateResource = (
  id,
  title,
  description,
  category,
  file_url,
  is_favorite
) => {
  return db.prepare(`
    UPDATE resources
    SET
      title = ?,
      description = ?,
      category = ?,
      file_url = ?,
      is_favorite = ?
    WHERE id = ?
  `).run(
    title,
    description,
    category,
    file_url,
    is_favorite,
    id
  );
};

// Delete resource
const deleteResource = (id) =>
  db.prepare(`
    DELETE FROM resources
    WHERE id = ?
  `).run(id);

module.exports = {
  createResourcesTable,
  getAllResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource
};