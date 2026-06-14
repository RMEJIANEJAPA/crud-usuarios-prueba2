const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host:            process.env.DB_HOST,
  port:            Number(process.env.DB_PORT) || 3306,
  user:            process.env.DB_USER,
  password:        process.env.DB_PASSWORD,
  database:        process.env.DB_NAME,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  waitForConnections: true,
  queueLimit:      0,
  timezone:        '+00:00',
});

async function testConnection() {
  const conn = await pool.getConnection();
  conn.release();
  console.log('✅  Conexión a MySQL establecida');
}

module.exports = { pool, testConnection };
