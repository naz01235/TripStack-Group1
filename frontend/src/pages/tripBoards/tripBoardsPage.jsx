import { useState } from "react";
import Button from "../../components/button/Button";
import DiscoveryCard from "../../components/cards/discoveryCard/DiscoveryCard";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/button/Button";
import DiscoveryCard from "../../components/cards/discoveryCard/DiscoveryCard";
import AddFlightModal from "../../components/addFlight/addFlightModal";
import "./tripBoardsPage.css";

const categories = ["All", "Food", "Activities", "Accomodation", "Flights"];

// Hardcoded data to build the layout. Later this comes from the database.  API Call: api.get("/api/v2/board_items/:trip_id", getBoardsWithoutUserID);
const sampleDiscoveries = [
  {
    id: 1,
    type: "image",
    category: "Food",
    title: "NameOfTheRestaurant",
    description: "Amazing Resto with view",
    url: "https://www.instagram.com",
    imageUrl: "/images/restaurant.jpg",
    source: "Instagram",
    timeAgo: "5d ago",
  },
  {
    id: 2,
    type: "note",
    category: "Activities",
    description: "Here I just wanted to include a massive amount of text",
    timeAgo: "3d ago",
  },
  {
    id: 3,
    type: "link",
    category: "Activities",
    description: "Here is a website link",
    url: "https://www.websitelink.com",
    timeAgo: "3d ago",
  },
  {
    id: 4,
    type: "image",
    category: "Activities",
    title: "Photo Uploaded",
    imageUrl: "/images/bali.jpg", // replace with a real photo
    timeAgo: "5d ago",
  },
  {
    id: 5,
    type: "image",
    category: "Accommodation",
    title: "NameOfHotel",
    description: "Amazing 5 star Hotel",
    url: "https://www.tiktok.com",
    imageUrl: "/images/hotel.jpg", // replace with a real photo
    source: "TikTok",
    timeAgo: "2h ago",
  },
  {
    id: 6,
    type: "flight",
    category: "Flights",
    title: "Flight",
    route: "London - Tokyo",
    dates: "Oct12 - Oct 22",
    description: "I found this direct flight that seems reasonable",
    timeAgo: "1d ago",
  },
];

export default function TripBoards() {
  const [selectedCategory, setSelectedCategory] = useState("All"); //Initially sotres all categories.
  const [isFlightModalOpen, setIsFlightModalOpen] = useState(false);

  console.log(
    `selectedCategory ${selectedCategory}, setSelectedCategory ${setSelectedCategory}`,
  );
  return (
    <>
      <header className="page-header">
        {/* <h2>Collect. Curate. Travel</h2> */}
        <h2>My trip discoveries</h2>
        <div className="page-header-details">
          <p className="page-header-trip">Tokyo Oct12 - Oct 22</p>
          <button className="page-header-edit" aria-label="Edit trip details">
            {/* <PencilIcon /> */}
          </button>
        </div>
        <p className="media-detail">42 Items</p>
      </header>
      <div className="board-toolbar">
        {/* <SearchBar /> */}
        <div className="board-toolbar-actions">
          <Button>Add Discovery</Button>
          <Button onClick={() => setIsFlightModalOpen(true)}>Add Flight</Button>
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
            onClick={() => setSelectedCategory(category)} //Updates the selected category when the user clicks a button
          >
            {category}
          </Button>
        ))}
      </section>
      <section className="discovery-cards">
        {sampleDiscoveries.map((item) => (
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
