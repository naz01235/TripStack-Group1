import React from "react";

export const SearchResult = ({ result }) => {
  return (
    <div
      className="search-result"
      onClick={(e) => {
        alert(`you clicked ${result}`);
      }}
    >
      {result}
    </div>
  );
};
