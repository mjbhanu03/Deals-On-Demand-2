const mysql2 = require('mysql2/promise')
const env = require('dotenv')
env.config()
const pool={
  localhost:process.env.DB_HOST,
   user: process.env.DB_USER,
   password: process.env.DB_PASSWORD,
   database: process.env.DB_DATABASE
};
const database = mysql2.createPool(pool)

module.exports = database