const { pool } = require("../../db-connection");

//to do:
//greenlist approved pages
//check page is on approved list, then go into the switch
//at some point we need to make sure the user can only see their own data
const greenlist = [];

exports.selectSearchResults = async (page, search) => {
  console.log("selectSearch:", page);
  try {
    const searchTerm = `%${search}%`;
    let sqlQuery = "";
    let results = [];
    switch (page) {
      case "/trips":
        sqlQuery = `SELECT * FROM trips WHERE destination_name LIKE ? OR start_date LIKE ? OR end_date LIKE ? OR description_text LIKE ?`;
        results = [rows] = await pool
          .promise()
          .query(sqlQuery, Array(4).fill(searchTerm));
        return results;
      case "/boards":
        sqlQuery = `SELECT * FROM board_items 
            WHERE category LIKE ?
            OR title LIKE ? 
            OR description LIKE ?`;
        results = [rows] = await pool
          .promise()
          .query(sqlQuery, Array(3).fill(searchTerm));
        return results;
      //case "flight":
      //     sqlQuery = "SELECT * FROM flight_details;";
      //case "/":
      //     sqlQuery = "SELECT * FROM [INSERTHERE] ;";
    }
    throw new Error("400");
  } catch ({ status, error }) {
    error.status = status;
    return Promise.reject(error);
  }
};
