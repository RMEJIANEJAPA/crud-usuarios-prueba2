const { pool } = require('../config/database');

const ALLOWED_SORT_FIELDS = ['id', 'nombre', 'apellido', 'email', 'estado', 'created_at'];

async function findAll({ page = 1, limit = 10, search = '', sort = 'id', order = 'ASC' } = {}) {
  const offset = (page - 1) * limit;
  const col    = ALLOWED_SORT_FIELDS.includes(sort) ? sort : 'id';
  const dir    = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
  const like   = `%${search}%`;

  // LIMIT/OFFSET are safe integers validated above — interpolated to avoid
  // the mysql2 prepared-statement type error with MySQL 8 (ER_WRONG_ARGUMENTS).
  const [rows] = await pool.execute(
    `SELECT * FROM usuarios
      WHERE nombre LIKE ? OR apellido LIKE ? OR email LIKE ?
      ORDER BY ${col} ${dir}
      LIMIT ${limit} OFFSET ${offset}`,
    [like, like, like]
  );

  const [[{ total }]] = await pool.execute(
    `SELECT COUNT(*) AS total FROM usuarios
      WHERE nombre LIKE ? OR apellido LIKE ? OR email LIKE ?`,
    [like, like, like]
  );

  return { rows, total };
}

async function findById(id) {
  const [rows] = await pool.execute('SELECT * FROM usuarios WHERE id = ?', [id]);
  return rows[0] || null;
}

async function findByEmail(email, excludeId = null) {
  const [rows] = excludeId
    ? await pool.execute('SELECT id FROM usuarios WHERE email = ? AND id <> ?', [email, excludeId])
    : await pool.execute('SELECT id FROM usuarios WHERE email = ?', [email]);
  return rows[0] || null;
}

async function create({ nombre, apellido, email, telefono, estado }) {
  const [result] = await pool.execute(
    'INSERT INTO usuarios (nombre, apellido, email, telefono, estado) VALUES (?, ?, ?, ?, ?)',
    [nombre, apellido, email, telefono || null, estado || 'activo']
  );
  return findById(result.insertId);
}

async function update(id, { nombre, apellido, email, telefono, estado }) {
  await pool.execute(
    'UPDATE usuarios SET nombre=?, apellido=?, email=?, telefono=?, estado=? WHERE id=?',
    [nombre, apellido, email, telefono || null, estado, id]
  );
  return findById(id);
}

async function remove(id) {
  const [result] = await pool.execute('DELETE FROM usuarios WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = { findAll, findById, findByEmail, create, update, remove };
