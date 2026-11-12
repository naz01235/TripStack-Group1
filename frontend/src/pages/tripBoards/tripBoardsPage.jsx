import { useState, useEffect, useCallback } from "react";
import { Filter } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/button/Button";
import FilterButton from "../../components/button/FilterButton";
import DiscoveryCard from "../../components/cards/discoveryCard/DiscoveryCard";
import { formatDateToText } from "../../utils/dateFormatter";
import AddFlightModal from "../../components/addFlight/addFlightModal";
import "./tripBoardsPage.css";

const categories = [
  "All",
  "Dining",
  "Activity",
  "Accommodation",
  "Flight",
  "Transport",
  "Note",
  "Link",
  "Image",
];

export default function TripBoards() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [isFlightModalOpen, setIsFlightModalOpen] = useState(false);
  const [trip, setTrip] = useState(null);
  const [discoveries, setDiscoveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { tripId } = useParams();

  const visibleCategories = [
    "All",
    "Dining",
    "Activity",
    "Accommodation",
    "Flight",
  ];

  const additionalCategories = ["Transport", "Note", "Link", "Image"];

  // Get the trip board information from the backend
  const loadBoard = useCallback(async () => {
    if (!tripId || tripId === "undefined") {
      return;
    }

    try {
      const res = await fetch(
        "http://localhost:3000/api/trips/" + tripId + "/board",
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Could not load the board");
      }

      setTrip(data.trip);
      setDiscoveries(data.items);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [tripId]);

  useEffect(() => {
    loadBoard();
  }, [loadBoard]);

  // Choose which cards to show
  let visibleDiscoveries = [];

  if (selectedCategory === "All") {
    visibleDiscoveries = discoveries;
  } else {
    visibleDiscoveries = discoveries.filter(
      (item) => item.category === selectedCategory,
    );
  }

  // While waiting, or if something went wrong, show a message instead of the page
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!trip) return <p>Trip not found</p>;

  return (
    <>
      <header className="page-header">
        <h2>My trip discoveries</h2>

        <div className="page-header-details">
          <p className="page-header-trip">
            {trip.destination_name || trip.destination}{" "}
            {formatDateToText(trip.start_date)} -{" "}
            {formatDateToText(trip.end_date)}
          </p>

          <button className="page-header-edit" aria-label="Edit trip details">
            {/* <PencilIcon /> */}
          </button>
        </div>

        <p className="media-detail">{trip.itemCount} Items</p>
      </header>

      <div className="board-toolbar">
        <div className="board-toolbar-actions">
          <Button onClick={() => navigate(`/boards/addstack/${tripId}`)}>
            Add Discovery
          </Button>

          <Button onClick={() => setIsFlightModalOpen(true)}>Add Flight</Button>
        </div>
      </div>

      <section
        className="discovery-filters"
        aria-label="Filter discoveries by category"
      >
        {visibleCategories.map((category) => (
          <FilterButton
            key={category}
            active={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </FilterButton>
        ))}

        <button
          className="filter-icon-button"
          onClick={() => setShowMoreFilters(!showMoreFilters)}
          aria-label="Show more categories"
          aria-expanded={showMoreFilters}
        >
          <Filter size={24} />
        </button>
      </section>
      {showMoreFilters && (
        <div className="more-filters">
          {additionalCategories.map((category) => (
            <FilterButton
              key={category}
              active={selectedCategory === category}
              onClick={() => {
                setSelectedCategory(category);
              }}
            >
              {category}
            </FilterButton>
          ))}
        </div>
      )}

      <section className="discovery-cards">
        {visibleDiscoveries.map((item) => (
          <DiscoveryCard key={item.id} item={item} />
        ))}
      </section>

      <AddFlightModal
        isOpen={isFlightModalOpen}
        onClose={() => setIsFlightModalOpen(false)}
        onFlightSaved={loadBoard}
        tripId={tripId}
      />
    </>
  );
}
