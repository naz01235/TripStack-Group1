import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/button/Button";
import DiscoveryCard from "../../components/cards/discoveryCard/DiscoveryCard";
import AddFlightModal from "../../components/addFlight/addFlightModal";
import "./tripBoardsPage.css";

const categories = [
  "All",
  "Food",
  "Activity",
  "Accommodation",
  "Flight",
  "Transport",
  "Note",
  "Link",
  "Image",
];

// Hardcoded data to build the layout. Later this comes from the database.
// const sampleDiscoveries = [
//   {
//     id: 1,
//     type: 'image',
//     category: 'Food',
//     title: 'NameOfTheRestaurant',
//     description: 'Amazing Resto with view',
//     url: 'https://www.instagram.com',
//     imageUrl: '/images/restaurant.jpg',
//     source: 'Instagram',
//     timeAgo: '5d ago',
//   },
//   {
//     id: 2,
//     type: 'note',
//     category: 'Activities',
//     description: 'Here I just wanted to include a massive amount of text',
//     timeAgo: '3d ago',
//   },
//   {
//     id: 3,
//     type: 'link',
//     category: 'Activities',
//     description: 'Here is a website link',
//     url: 'https://www.websitelink.com',
//     timeAgo: '3d ago',
//   },
//   {
//     id: 4,
//     type: 'image',
//     category: 'Activities',
//     title: 'Photo Uploaded',
//     imageUrl: '/images/bali.jpg', // replace with a real photo
//     timeAgo: '5d ago',
//   },
//   {
//     id: 5,
//     type: 'image',
//     category: 'Accommodation',
//     title: 'NameOfHotel',
//     description: 'Amazing 5 star Hotel',
//     url: 'https://www.tiktok.com',
//     imageUrl: '/images/hotel.jpg', // replace with a real photo
//     source: 'TikTok',
//     timeAgo: '2h ago',
//   },
//   {
//     id: 6,
//     type: 'flight',
//     category: 'Flights',
//     title: 'Flight',
//     route: 'London - Tokyo',
//     dates: 'Oct12 - Oct 22',
//     description: 'I found this direct flight that seems reasonable',
//     timeAgo: '1d ago',
//   },
// ];

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(dateString) {
  const parts = dateString.split("-");

  const day = Number(parts[2]);
  const month = Number(parts[1]);

  return day + " " + monthNames[month - 1];
}

export default function TripBoards() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isFlightModalOpen, setIsFlightModalOpen] = useState(false);
  const [trip, setTrip] = useState(null);
  const [discoveries, setDiscoveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { tripId } = useParams();

  // Get the trip board information from the backend
  useEffect(() => {
    async function loadBoard() {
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
    }

    loadBoard();
  }, [tripId]);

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
            {trip.destination} {formatDate(trip.startDate)} -{" "}
            {formatDate(trip.endDate)}
          </p>

          <button className="page-header-edit" aria-label="Edit trip details">
            {/* <PencilIcon /> */}
          </button>
        </div>

        <p className="media-detail">{trip.itemCount} Items</p>
      </header>

      <div className="board-toolbar">
        <div className="board-toolbar-actions">
          <Button onClick={() => navigate("/boards/addstack")}>
            Add Discovery
          </Button>

          <Button
            onClick={() => navigate(`/boards/trips/${tripId}/add-flight`)}
          >
            Add Flight
          </Button>
        </div>
      </div>

      <section
        className="discovery-filters"
        aria-label="Filter discoveries by category"
      >
        {categories.map((category) => (
          <Button
            key={category}
            active={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </section>

      <section className="discovery-cards">
        {visibleDiscoveries.map((item) => (
          <DiscoveryCard key={item.id} item={item} />
        ))}
      </section>

      <AddFlightModal
        isOpen={isFlightModalOpen}
        onClose={() => setIsFlightModalOpen(false)}
      />
    </>
  );
}
