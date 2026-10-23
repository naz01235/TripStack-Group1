import "./FilterButton.css";

export default function FilterButton({ children, onClick, active = false }) {
  return (
    <button
      type="button"
      className={`filter-button ${active ? "active" : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
