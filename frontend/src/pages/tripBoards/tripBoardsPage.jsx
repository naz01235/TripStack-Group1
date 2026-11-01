import { useState } from 'react';
import Button from '../../components/button/Button';
import DiscoveryCard from '../../components/cards/discoveryCard/DiscoveryCard';

const categories = ['All', 'Food', 'Activities', 'Accomodation', 'Flights'];

export default function TripBoards() {
  const [selectedCategory, setSelectedCategory] = useState('All'); //Initially sotres all categories.

  console.log(
    `selectedCategory ${selectedCategory}, setSelectedCategory ${setSelectedCategory}`,
  );
  return (
    <>
      <header className="page-header">
        {/* <h2>Collect. Curate. Travel</h2> */}
        <h2>My trip discoveries</h2>
        <div className="page-header__details">
          <p className="page-header__trip">Tokyo Oct12 - Oct 22</p>
          <button className="page-header__edit" aria-label="Edit trip details">
            {/* <PencilIcon /> */}
          </button>
        </div>
        <p className="media-detail">42 Items</p>
      </header>
      <div className="board-toolbar">
        {/* <SearchBar /> */}
        <div className="board-toolbar__actions">
          <Button>Add Discovery</Button>
          <Button>Add Flight</Button>
        </div>
      </div>
      <section
        className="discovery-filters"
        aria-label="Filter discoveries by category"
      >
        {categories.map((category) => (
          <Button
            key={category}
            className="filter-button"
            active={selectedCategory === category}
            onClick={() => setSelectedCategory(category)} //Updates the selected category when the user clicks a button
          >
            {category}
          </Button>
        ))}
      </section>
      <section className="discovery-cards">
        <DiscoveryCard></DiscoveryCard>
      </section>
    </>
  );
}
