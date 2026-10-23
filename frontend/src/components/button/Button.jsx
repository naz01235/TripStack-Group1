// import "./buttonStyle.css";

export default function Button({
  children,
  onClick,
  type = 'button',
  className = '',
  active = false,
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
