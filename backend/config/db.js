const mysql = require('mysql2');
require('dotenv').config({ path: '../.env' }); // Try different path
// Or use this:
// require('dotenv').config();

console.log('DB Config:', {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD ? '***' : 'empty',
  database: process.env.DB_NAME
});

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'crm_db',
});

db.connect((err) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
    console.error('Please check your MySQL credentials in .env file');
    return;
  }
  console.log('✅ Connected to MySQL database');
});

module.exports = db;