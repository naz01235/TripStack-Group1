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
  test("Function returns a boolean & early exit works", () => {
    expect(isValidDate()).toBeFalsy();
    expect(typeof isValidDate()).toBe("boolean");
  });
  test("Function returns true for a future date", () => {
    expect(isValidDate("2026-12-30")).toBe(true);
    //something to possibly consider
    expect(isValidDate("3000-12-30")).toBe(true);
  });
  test("Function returns false for a past date", () => {
    expect(isValidDate("2026-10-30")).toBe(false);
    expect(isValidDate("2025-10-13")).toBe(false);
  });
  test("Function returns false for an invalid date", () => {
    expect(isValidDate("2026-10-100")).toBe(false);
    expect(isValidDate("2026-100-100")).toBe(false);
    expect(isValidDate("0-10-30")).toBe(false);
    expect(isValidDate("0000-00-00")).toBe(false);
    // to do test for months without a day 31
  });
  test("Function returns correctly for leap years", () => {
    expect(isValidDate("2028-02-29")).toBe(true);
    expect(isValidDate("2028-02-30")).toBe(false);
    expect(isValidDate("2027-02-29")).toBe(false);
    expect(isValidDate("2027-02-28")).toBe(false);
  });
  test("Function returns correctly for months without 31 days", () => {
    expect(isValidDate("2027-04-30")).toBe(true);
    expect(isValidDate("2027-04-31")).toBe(false);
  });

  test("Function returns false for a string that isn't a date", () => {
    expect(isValidDate("hello")).toBe(false);
  });
  test("Function returns false for a string that isn't a date", () => {
    expect(isValidDate("hello")).toBe(false);
    expect(isValidDate("0")).toBe(false);
  });
  test("Function returns false for a number", () => {
    expect(isValidDate(2026 - 12 - 30)).toBe(false);
    expect(isValidDate(1793978310)).toBe(false);
  });
});
