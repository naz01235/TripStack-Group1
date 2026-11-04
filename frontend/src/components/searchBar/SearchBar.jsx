import axios from "axios";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import SearchResultsCard from "./SearchResultsCard";
import { useParams, useSearchParams, useLocation } from "react-router";

export function SearchBar() {
  const [searchBarInput, setSearchBarInput] = useState("");
  const [searchResult, setsearchResult] = useState([]);

  const params = useParams();
  const searchParams = useSearchParams();

  console.log(params, "params");

  const baseURL = "http://localhost:3000/api";

  const { pathname } = useLocation();
  console.log("searchbar", useLocation());

  useEffect(() => {
    if (!searchBarInput.trim()) {
      console.log("early exit from search");
      setsearchResult([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        // CHANGE THIS TO GO TO BACKEND
        //get the page the user is on, get their search input
        const searchResponse = await axios.get(`${baseURL}${pathname}/search`, {
          params: {
            page: pathname,
            search: searchBarInput,
          },
        });

        console.log(searchResponse, "searchResponse in searchbar");

        if (!searchResult) {
          throw new Error("error");
        }

        setsearchResult(searchResponse);
      } catch (error) {
        console.error(error);
      }
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [searchBarInput]);

  const handleInput = (e) => {
    setSearchBarInput(e.target.value);
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="search-box">
        <Search className="search-icon" size={20} aria-hidden="true" />
        <input
          type="text"
          placeholder="Search your adventures"
          aria-label="Search your adventures"
          onChange={handleInput}
        />
      </div>
      <div>
        <SearchResultsCard searchResult={searchResult} />
      </div>
    </form>
  );
}
