import { SearchResult } from "./SearchResult";
import "./searchResultsCard.css";
import "./searchResult.css";

export default function SearchResultsCard({ searchResult }) {
  return (
    <div className="results-list">
      {searchResult.data.map((result) => {
        return <SearchResult result={result.title} key={result.item_id} />;
      })}
    </div>
  );
}
