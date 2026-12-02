// Koneksi database MySQL (mysql2/promise).
// Semua query di aplikasi memakai prepared statement (placeholder `?`)
// lewat pool ini, jadi input pengguna tidak pernah dirangkai ke string SQL.
require('dotenv').config();
const mysql = require('mysql2/promise');

// Pool koneksi: dipakai bersama oleh semua route dan service.
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'bumikarya',
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Helper query singkat: jalankan prepared statement dan kembalikan barisnya.
async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

// Helper untuk mengambil satu baris saja (atau null bila tidak ada).
async function querySatu(sql, params = []) {
  const rows = await query(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

module.exports = { pool, query, querySatu };
