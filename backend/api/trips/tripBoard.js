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

}

  // Shows a friendly site name on the card (other sites show nothing)
function getSourceName(url) {
  if (!url) {
    return null;
  }
  if (url.includes("instagram")) {
    return "Instagram";
  }
  if (url.includes("tiktok")) {
    return "TikTok";
  }
  if (url.includes("youtube")) {
    return "YouTube";
  }
  return null;
}
