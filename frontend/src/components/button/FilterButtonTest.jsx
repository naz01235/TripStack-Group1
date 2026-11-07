
import FilterButton from "./FilterButton";

export default function FilterButtonTest() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>TripStack Filter Buttons</h2>

      <FilterButton active>All</FilterButton>
      <FilterButton>Food</FilterButton>
      <FilterButton>Activities</FilterButton>
      <FilterButton>Accommodation</FilterButton>
      <FilterButton>Flights</FilterButton>
    </div>
  );
}
