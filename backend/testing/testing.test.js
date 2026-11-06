const {
  createDatabaseConnection,
  closeDatabaseConnection,
} = require("./dbHelper");

describe("Users Test Suite", () => {
  let db;

  beforeAll(async () => {
    db = await createDatabaseConnection();

    await db.query(`
      CREATE TABLE users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255)
      )
    `);
  });

  afterAll(async () => {
    await closeDatabaseConnection();
  });
});
