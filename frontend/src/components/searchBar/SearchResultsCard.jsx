import { SearchResult } from "./SearchResult";
import "./searchResultsCard.css";
import "./searchResult.css";

export default function SearchResultsCard({ searchResult, pathname }) {
  console.log("in searchResultsCard results", searchResult);
  return (
    <div className="results-list">
      {searchResult.data.map((result) => {
        return (
          <SearchResult
            result={result.title || result.destination_name}
            id={result.trip_id}
            key={result.item_id}
            pathname={pathname}
          />
        );
      })}
    </div>
  );
}
