// const mysql = require('mysql2');

// const db = mysql.createConnection({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASS,
//   database: process.env.DB_NAME,
//   port: 3306
// });

// db.connect(err => {
//   if (err) throw err;
//   console.log('MySQL Connected');
// });

// module.exports = db;

import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const db = await mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "petfeeder",
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306
});

console.log("✅ Connected to petfeeder database!");
export default db;



