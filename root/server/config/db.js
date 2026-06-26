const mysql = require('mysql2/promise');

// データベース接続設定
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'your_password',
    database: 'remens_db',
    // 【最重要】JST(日本標準時) 0:00基準を維持するための設定
    timezone: '+09:00', 
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;