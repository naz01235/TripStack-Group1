const { pool } = require("../../db-connection");

// Decides what kind of card the page should show
function getItemType(row) {
  if (row.category === "Flight") {
    return "flight";
  }
  if (row.media_url) {
    return "image";
  }
  if (row.source_url) {
    return "link";
  }
  return "note";

  