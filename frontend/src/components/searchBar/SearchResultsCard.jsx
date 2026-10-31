export default function SearchResultsCard({ results }) {
  const something = results?.map((e, i) => <li key={e.i}>{e}</li>);

  return <ul>{something}</ul>;
}
