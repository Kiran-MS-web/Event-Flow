require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function insertDummyData() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'event_management',
            multipleStatements: true
        });

        const sqlFile = path.join(__dirname, '..', 'dummy_data.sql');
        const sql = fs.readFileSync(sqlFile, 'utf8');

        console.log('Inserting dummy data...');
        // execute the SQL
        const queries = sql.split(';').map(q => q.trim()).filter(q => q.length > 0);
        for (let query of queries) {
             await connection.query(query);
        }
        
        console.log('Dummy data inserted successfully!');
        await connection.end();
    } catch (error) {
        console.error('Error inserting dummy data:', error);
    }
}

insertDummyData();
