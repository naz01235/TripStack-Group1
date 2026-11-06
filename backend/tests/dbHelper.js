const mysql = require("mysql2/promise");

const uniqueDbName = `test_db_worker_${process.env.JEST_WORKER_ID || "1"}`;

let pool;

async function createDatabaseConnection() {
  const newConnection = await mysql.createConnection({
    host: "localhost",
    user: `${process.env.DBUSERADMINUSER}`, //add your user to your .env
    password: `${process.env.DBUSERADMINPASSWORD}`, //add your password to your .env
  });

  await newConnection.query(`DROP DATABASE IF EXISTS ${uniqueDbName}`);
  await newConnection.query(`CREATE DATABASE ${uniqueDbName}`);
  await newConnection.end();

  pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "password",
    database: uniqueDbName, // Lock it to this private database!
    connectionLimit: 5,
  });

  return pool;
}

async function closeDatabaseConnection() {
  if (pool) {
    await pool.end();
  }

  const newConnection = await mysql.createConnection({
    host: "localhost",
    user: `${process.env.DBUSERADMINUSER}`, //add your user to your .env
    password: `${process.env.DBUSERADMINPASSWORD}`, //add your password to your .env
  });

  await newConnection.query(`DROP DATABASE IF EXISTS ${uniqueDbName}`);
  await newConnection.end();
}

module.exports = { createDatabaseConnection, closeDatabaseConnection };
