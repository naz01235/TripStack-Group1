const {
  createDatabaseConnection,
  closeDatabaseConnection,
} = require("./dbHelper");

const { isValidDate } = require("../api/utils/dates/dateValidator");

let db;

beforeAll(async () => {
  db = await createDatabaseConnection();
});

afterAll(async () => {
  await closeDatabaseConnection();
});

describe("isValidDate Test Suite", () => {
  test("Function returns a boolean", () => {
    expect(isValidDate()).toBeFalsy();
    expect(typeof isValidDate()).toBe("boolean");
  });
});
