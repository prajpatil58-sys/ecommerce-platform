const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');
const { JWT_SECRET } = require('../middleware/auth');

async function register(email, password, name) {
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(
    'INSERT INTO users (email, password_hash, name, role) VALUES ($1, $2, $3, $4) RETURNING id, email, name, role, created_at',
    [email, hashedPassword, name, 'customer']
  );
  const user = result.rows[0];
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
  return { user: { id: user.id, email: user.email, name: user.name, role: user.role }, token };
}

async function login(email, password) {
  const result = await pool.query(
    'SELECT id, email, password_hash, name, role FROM users WHERE email = $1',
    [email]
  );
  const user = result.rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    throw new Error('Invalid credentials');
  }
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
  return {
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
    token
  };
}

module.exports = { register, login };
