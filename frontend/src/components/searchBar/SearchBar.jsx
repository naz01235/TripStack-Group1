import { Search } from "lucide-react";
import { useState, useEffect } from "react";
// import SearchResultsCard from "./SearchResultsCard";

export function SearchBar() {
  const [searchBarInput, setSearchBarInput] = useState("");
  const [searchResult, setsearchResult] = useState([]);

  useEffect(() => {
    //early exit for the search
    if (!searchBarInput.trim()) {
      setsearchResult([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const searchResponse = sampleData.filter((data) => {
          return data.title
            .toLowerCase()
            .includes(searchBarInput.toLowerCase());
        });

        if (!searchResponse) {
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
    <>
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
        <ul className="result-list">
          {searchResult.map((e, index) => {
            return <li key={index}>{e.title}</li>;
          })}
        </ul>
      </div>
    </>
  );
}
