const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatDateToText(dateString) {
  if (!dateString) return "";
  const parts = dateString.split(" - ");
  const day = Number(parts[2]);
  const month = Number(parts[1]);
  return `${day} ${monthNames[month - 1]}`;
}

export function formatDateToUK(dateString) {
  if (!dateString) return "";

  if (dateString.includes(" - ")) {
    const doubleDates = dateString.split(" - ");
    return `${formatDateToUK(doubleDates[0])} - ${formatDateToUK(doubleDates[1])}`;
  }

  if (dateString.includes("/")) return dateString;

  const parts = dateString.split("-");
  if (parts.length !== 3) return dateString;

  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}
