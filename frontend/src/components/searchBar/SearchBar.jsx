import axios from "axios";
import { Search } from "lucide-react";
import { Activity, useState, useEffect } from "react";
import SearchResultsCard from "./SearchResultsCard";
import { useParams, useSearchParams, useLocation, Form } from "react-router";

let timer;
const myStyle = { display: "flex", "flex-direction": "column" };

export function SearchBar() {
  const [searchBarInput, setSearchBarInput] = useState("");
  const [searchResult, setsearchResult] = useState([]);
  const [isShowingSearchResults, setIsShowingSearchResults] = useState(false);
  const params = useParams();

  const baseURL = "http://localhost:3000/api";
  console.log("IN SEARCH BAR:", "base url", baseURL);
  const { pathname } = useLocation();
  console.log("IN SEARCH BAR:", "pathname", pathname);

  useEffect(() => {
    console.log("IN USE EFFECT");
    if (!searchBarInput.trim()) {
      console.log("early exit from search");
      setsearchResult([]);
      setIsShowingSearchResults(false);
      return;
    }

    const something = async () => {
      try {
        const searchResponse = await axios.get(
          `${baseURL}/${pathname.split("/")[1]}/search`,
          {
            params: {
              page: pathname.split("/")[1],
              search: searchBarInput,
            },
          },
        );
        //     if (!searchResult) {
        //       throw new Error(error);
        //     }
        console.log(searchResponse, "SEARCH BAR SEARCH RESULT");
        setsearchResult(searchResponse.data);
        setIsShowingSearchResults("true");
      } catch (error) {}
    };
    something();
    //   } catch (error) {
    //     console.error(error);
    //   }
    // }, 500);
  }, [searchBarInput]);

  const handleInput = (e) => {
    if (timer) {
      clearTimeout(timer);
      timer = undefined;
    }

    timer = setTimeout(() => {
      setSearchBarInput(e.target.value);
      setIsShowingSearchResults(true);
    }, 1000);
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
        {isShowingSearchResults && (
          <SearchResultsCard searchResult={searchResult} pathname={pathname} />
        )}
      </div>
    </div>
  );
}
