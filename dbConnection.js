const mysql = require('mysql2/promise');
require('dotenv').config();

async function getConnection() {
    return await mysql.createConnection({
        host: 'localhost',
        port: 3306,
        user: 'root',
        password: process.env.DB_PASSWORD,
        database: 'practice_db',
        allowPublicKeyRetrieval: true  
    });
}

module.exports = { getConnection };

	
