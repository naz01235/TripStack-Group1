import axios from "axios";
import { Search } from "lucide-react";
import { Activity, useState, useEffect } from "react";
import SearchResultsCard from "./SearchResultsCard";
import { useParams, useSearchParams, useLocation, Form } from "react-router";

const myStyle = { display: "flex", "flex-direction": "column" };

export function SearchBar() {
  const [searchBarInput, setSearchBarInput] = useState("");
  const [searchResult, setsearchResult] = useState([]);
  const [isShowingSearchResults, setIsShowingSearchResults] = useState(false);
  const params = useParams();

  const baseURL = "http://localhost:3000/api";
  const { pathname } = useLocation();
  console.log(pathname, "in searchbar");
  useEffect(() => {
    if (!searchBarInput.trim()) {
      console.log("early exit from search");
      setsearchResult([]);
      setIsShowingSearchResults(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const searchResponse = await axios.get(`${baseURL}${pathname}/search`, {
          params: {
            page: pathname,
            search: searchBarInput,
          },
        });
        console.log(searchResponse, "searchResponse in searchbar");

        if (!searchResult) {
          throw new Error(error);
        }

        setsearchResult(searchResponse);
        setIsShowingSearchResults("true");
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
    <div className="anchor">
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
        <Activity mode={isShowingSearchResults ? "visible" : "hidden"}>
          <SearchResultsCard searchResult={searchResult} pathname={pathname} />
        </Activity>
      </div>
    </div>
  );
}
