import { Link, useLocation, useNavigate } from "react-router-dom";
import "./searchResult.css";
import { Form } from "react-router-dom";
import { useState } from "react";

export const SearchResult = ({ result, pathname, id }) => {
  // const [newUrlPath, setUrlPath] = useState("");
  console.log("in searchResult, result", result);
  let urlPath = `${pathname}/${id}`;
  let newUrlPath = `${pathname}`;
  const navigate = useNavigate();

  const handleClick = async () => {
    navigate(urlPath);
  };

  return (
    <Link
      onClick={(event) => {
        event.preventDefault();

        handleClick(urlPath);
        console.log(handleClick(urlPath));
      }}
      className="search-result"
    >
      {result}
    </Link>
  );
};
