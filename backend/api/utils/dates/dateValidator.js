function isValidDate(dateString) {
  if (!dateString || typeof dateString !== "string") {
    return false;
  }

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dateString)) {
    return false;
  }

  const [year, month, day] = dateString.split("-").map(Number);

  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  const recovertString = parsedDate.toISOString().split("T")[0];

  if (recovertString !== dateString) {
    return false;
  }

  const localToday = new Date();
  const todayStr = localToday.toISOString().split("T")[0];

  return recovertString >= todayStr;
}

module.exports = { isValidDate };
