const { selectSearchResults } = require("./models");

exports.getSearchResults = async (req, res, next) => {
  try {
    const { page, search } = req.query;
    const result = await selectSearchResults(page, search);
    console.log(result);

    res.status(200).send(result[0]);
  } catch (error) {
    next(error);
  }
};
