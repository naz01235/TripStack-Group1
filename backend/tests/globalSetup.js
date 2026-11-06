const mysql = require("mysql2/promise");

module.exports = async () => {
  console.log("Connecting to the DB...");

  const newConnection = await mysql.createConnection({
    host: "localhost",
    user: `${process.env.DBUSERTEST}`, //add your user to your .env
    password: `${process.env.DBPASSWORDTEST}`, //add your password to your .env
    database: `${process.env.DBNAMETEST}`, //add your database name to your .env
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    dateStrings: true, //added to normalize DATE from trips table
  });

  try {
    await newConnection.query("DROP DATABASE IF EXISTS test_db_template");
    await newConnection.query("CREATE DATABASE test_db_template");

    console.log("Template DB is ready");
  } catch (err) {
    console.error("failed to set up the global DB:", err);
    throw error;
  } finally {
    await newConnection.end();
  }
};
