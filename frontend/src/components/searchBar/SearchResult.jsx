import { Link, useLocation } from "react-router-dom";
import "./searchResult.css";
import { Form } from "react-router-dom";

export const SearchResult = ({ result, pathname, id }) => {
  console.log("in searchResult", pathname);
  return (
    <Link
      onClick={(event) => {
        // event.preventDefault();
        console.log("clicked");
      }}
      className="search-result"
      to={`${pathname}/trip/${id}`}
    >
      {result}
    </Link>
  );
};
//send links to pages, they can be placeholder pages for now.
