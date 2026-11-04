import { SearchResult } from "./SearchResult";

export default function SearchResultsCard({ searchResult }) {
  // const [hover, setHover] = useState(false);
  return (
    <div
      className="results-list"
      onMouseEnter={() => {
        setHover(true);
      }}
      onMouseLeave={() => {
        setHover(true);
      }}
    >
      {searchResult.data.map((result) => {
        return <SearchResult result={result.title} key={result.item_id} />;
      })}
    </div>
  );
}
