const { db } = require('../config/db');

const createUser = async (userData) => {
  const { name, email, password, bio, location } = userData;
  const [result] = await db.query(
    'INSERT INTO users (name, email, password, bio, location) VALUES (?, ?, ?, ?, ?)',
    [name, email, password, bio || null, location || null]
  );
  return result.insertId;
};

const findUserByEmail = async (email) => {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
};

const findUserById = async (id) => {
  const [rows] = await db.query(
    'SELECT id, name, email, bio, location, created_at FROM users WHERE id = ?',
    [id]
  );
  return rows[0];
};

const getAllUsers = async () => {
  const [rows] = await db.query(
    'SELECT id, name, email, bio, location, created_at FROM users ORDER BY created_at DESC'
  );
  return rows;
};

module.exports = { createUser, findUserByEmail, findUserById, getAllUsers };