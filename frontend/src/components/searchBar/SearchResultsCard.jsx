import { SearchResult } from "./SearchResult";
import "./searchResultsCard.css";
import "./searchResult.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./searchResult.css";
import { Form } from "react-router-dom";
import { useState } from "react";

export default function SearchResultsCard({ searchResult, pathname }) {
  console.log(searchResult, "SEARCH RESULTS CARD searchResult para,");

  const navigate = useNavigate();
  const baseURL = "http://localhost:3000/api";
  return (
    <div className="results-list">
      {searchResult.map((result) => {
        const handleClick = async () => {
          navigate(result.dynamicUrl);
        };
        return (
          //   result=

          <Link
            key={result.item_id}
            onClick={(event) => {
              event.preventDefault();

              handleClick();
            }}
            className="search-result"
          >
            {result.title || result.destination_name}
          </Link>
        );
      })}
    </div>
  );
}
