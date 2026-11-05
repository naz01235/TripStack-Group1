import { Link } from "react-router-dom";
import "./searchResult.css";

export const SearchResult = ({ result }) => {
  return (
    <Link
      className="search-result"
      //   onClick={(e) => {
      //     // alert(`you clicked ${result}`);
      //   }}
      //   // onMouseEnter={() => {
      //   //   setHover(true);
      //   // }}
      //   // onMouseLeave={() => {
      //   //   setHover(false);
      //   // }}
    >
      {result}
    </Link>
  );
};
//send links to pages, they can be placeholder pages for now.
