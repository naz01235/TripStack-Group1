import React from "react";

export default function FilterBar({ activeCategory, onCategoryChange }) {
  const filterCategories = [
    "All",
    "Flight",
    "Stay",
    "Dining",
    "Activity",
    "Transport",
    "Note",
  ];

  return (
    <div className="boardControlsRow">
      <div className="filterPillsGroup">
        {filterCategories.map((cat) => (
          <button
            key={cat}
            className={`filterPill ${activeCategory === cat ? "active" : ""}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
