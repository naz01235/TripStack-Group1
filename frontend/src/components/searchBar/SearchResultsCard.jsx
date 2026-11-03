export default function SearchResultsCard({ searchResult }) {
  console.log(searchResult, "search results card");

  return (
    <ul>
      {searchResult.map((e, i) => {
        <li key={e.i}>{e}</li>;
      })}
    </ul>
  );
}
