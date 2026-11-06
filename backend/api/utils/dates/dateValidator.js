function isValidDate(dateString) {
  if (!dateString) return false;

  const selectedDate = new Date(dateString);
  selectedDate.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return selectedDate >= today;
}

module.exports = { isValidDate };
