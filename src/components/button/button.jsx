import Button from "./buttonStyle.css";

export default function Button({ children, onClick, type = "button" }) {
  return (
    <button type={type} className="custom-btn" onClick={onClick}>
      {children}
    </button>
  );
}
