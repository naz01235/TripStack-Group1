import { useState } from 'react';
import Button from '../../components/button/Button';

const categories = ['All', 'Food', 'Activities', 'Accomodation', 'Flights'];

export default function TripBoards() {
  const [selectedCategory, setSelectedCategory] = useState('All'); //Initially sotres all categories.

  console.log(
    `selectedCategory ${selectedCategory}, setSelectedCategory ${setSelectedCategory}`,
  );
  return (
    <>
      <div className="board-page">
        <h2>Collect. Curate. Travel</h2>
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
    </>
  );
}
