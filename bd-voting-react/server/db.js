const mysql = require('mysql2');

// Create a connection pool — replaces PHP's db.php and db_connect.php
// Uses the same credentials as your XAMPP MySQL setup
const pool = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: 'R_RN@135',   // your MySQL root password
  database: 'bd_voting',  // same database name
  charset: 'utf8mb4',     // matches db_connect.php $conn->set_charset("utf8mb4")
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 5000   // fail fast (5s) when MySQL is down
});

// Use promise-based interface for async/await
const db = pool.promise();

module.exports = db;
