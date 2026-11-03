import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import SearchResultsCard from "./SearchResultsCard";
// import SearchResultsCard from "./SearchResultsCard";

const sampleData = [
  {
    id: 1,
    title: "React Official Documentation",
    url: "https://reactjs.org/",
  },
  {
    id: 2,
    title: "Mozilla Developer Network (MDN)",
    url: "https://developer.mozilla.org/",
  },
  {
    id: 3,
    title: "Stack Overflow",
    url: "https://stackoverflow.com/",
  },
  {
    id: 4,
    title: "GitHub",
    url: "https://github.com/",
  },
  {
    id: 5,
    title: "npm",
    url: "https://www.npmjs.com/",
  },
];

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
        const searchResponse = await sampleData.filter((data) => {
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
        {console.log(searchResult, "search bar comp")}
        <SearchResultsCard searchResult={searchResult} />
      </div>
    </form>
  );
}
