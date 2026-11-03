const { pool } = require("../../db-connection");

//to do:
//greenlist approved pages
//check page is on approved list, then go into the switch
//at some point we need to make sure the user can only see their own data
const greenlist = [];

exports.selectSearchResults = async (page, search) => {
  try {
    const searchTerm = `%${search}%`;
    let sqlQuery = "";
    let results = [];
    switch (page) {
      case "dashboard":
        sqlQuery = `SELECT * FROM trips WHERE destination_name LIKE ? OR start_date LIKE ? OR end_date LIKE ? OR description_text LIKE ?`;
        return ([rows] = await pool
          .promise()
          .query(sqlQuery, Array(4).fill(searchTerm)));
      //   case "flight":
      //     sqlQuery = "SELECT * FROM flight_details;";
      case "discovery":
        sqlQuery = `SELECT * FROM board_items 
          WHERE category LIKE ?
          OR title LIKE ? 
          OR description LIKE ?`;
        return ([rows] = await pool
          .promise()
          .query(sqlQuery, Array(3).fill(searchTerm)));
    }
    console.log(results);
    return results;
  } catch (error) {
    console.error(error);
  }
};
