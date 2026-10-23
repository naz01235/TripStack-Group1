// import "./buttonStyle.css";

export default function Button({
  children, //The text displayed inside the button
  onClick,
  type = 'button',
  className = '',
  active = false, //Indicates whether the category is currently selected
}) {
  return (
    <button
      type={type}
      className={`btn btn-primary ${className} ${active ? 'active' : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
