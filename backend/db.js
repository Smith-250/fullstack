import mysql from 'mysql2';
import dotenv from 'dotenv';

dotenv.config();

let db;

try {
   db = mysql.createConnection({
    host: process.env.HOST_NAME,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
    port: 3306
});
    console.log('Connected to the database successfully!');
} catch (error) {
    console.error('Error connecting to the database:', error);
}

export default db;