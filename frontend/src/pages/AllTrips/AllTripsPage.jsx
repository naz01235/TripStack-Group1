
import FilterButton from "../../components/button/FilterButton.jsx";

export default function AllTripsPage() {
  return (
    <div style={{ padding: "24px" }}>
      <h2>My Trips</h2>

      <div>
        <FilterButton active>All Trips</FilterButton>
        <FilterButton>Upcoming</FilterButton>
        <FilterButton>Past</FilterButton>
      </div>
    </div>
  );
}
