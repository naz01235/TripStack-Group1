import "./FilterButton.css";

export default function FilterButton({
  children,
  onClick,
  active = false,
}) {
  return (
    <button
      onClick={onClick}
      className={active ? "filter-button active" : "filter-button"}
    >
      {children}
    </button>
  );
}
