const { pool } = require('../config/db');

async function findUserByEmail(email) {
  const [rows] = await pool.query(
    'SELECT id, full_name, email, phone, password_hash, is_active, created_at FROM users WHERE email = ? LIMIT 1',
    [email]
  );
  return rows[0] || null;
}

async function findUserById(id) {
  const [rows] = await pool.query(
    'SELECT id, full_name, email, phone, is_active, created_at FROM users WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
}

async function createUser({ fullName, email, phone, passwordHash }) {
  const [result] = await pool.query(
    'INSERT INTO users (full_name, email, phone, password_hash) VALUES (?, ?, ?, ?)',
    [fullName, email, phone, passwordHash]
  );
  return findUserById(result.insertId);
}

async function findAdminByEmail(email) {
  const [rows] = await pool.query(
    'SELECT id, name, email, password_hash, role, is_active FROM admins WHERE email = ? LIMIT 1',
    [email]
  );
  return rows[0] || null;
}

async function findAdminById(id) {
  const [rows] = await pool.query(
    'SELECT id, name, email, role, is_active, created_at FROM admins WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
}

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  findAdminByEmail,
  findAdminById,
};
