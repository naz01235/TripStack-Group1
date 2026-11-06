// tests/globalTeardown.js
const mysql = require("mysql2/promise");

module.exports = async () => {
  console.log("Cleaning up the template_db");

  const newConnection = await mysql.createConnection({
    host: "localhost",
    user: `${process.env.DBUSERADMINUSER}`, //add your user to your .env
    password: `${process.env.DBUSERADMINPASSWORD}`, //add your password to your .env
  });

  try {
    await newConnection.query("DROP DATABASE IF EXISTS test_db_template");
    newConnection.log("Global clean up successful");
  } catch (error) {
    newConnection.error("Global teardown failed:", error);
  } finally {
    await newConnection.end();
  }
};
