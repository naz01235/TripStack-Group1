const { selectSearchResults } = require("./models");

exports.getSearchResults = async (req, res, next) => {
  try {
    const { page, search } = req.params;
    const result = await selectSearchResults(page, search);
    console.log(result[0].length);
    res.status(200).send(result[0]);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};
