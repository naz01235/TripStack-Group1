import { useNavigate } from "react-router-dom";
import FilterButton from "../../components/button/FilterButton.jsx";


export default function AllTripsPage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "24px" }}>
      <h2>My Trips</h2>

      <div>
        <FilterButton active>All Trips</FilterButton>

        <FilterButton onClick={() => navigate("/trips/upcoming")}>
          Upcoming
        </FilterButton>

        <FilterButton onClick={() => navigate("/trips/past")}>
          Past
        </FilterButton>
      </div>

    </div>
  );
}