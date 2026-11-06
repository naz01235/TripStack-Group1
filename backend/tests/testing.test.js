const {
  createDatabaseConnection,
  closeDatabaseConnection,
} = require("./dbHelper");

const sum = require("./testing");

let db;

beforeAll(async () => {
  db = await createDatabaseConnection();
});

afterAll(async () => {
  await closeDatabaseConnection();
});

describe("Testing Test Suite", () => {
  test("adds 1 + 2 to equal 3", () => {
    expect(sum(1, 2)).toBe(3);
  });
});
