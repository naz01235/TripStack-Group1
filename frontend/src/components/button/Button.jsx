// import "./buttonStyle.css";

export default function Button({ children, onClick, type = "button" }) {
  return (
    <>
    <button type={type} className="btn btn-primary" onClick={onClick}>
      {children}
    </button>
    <button className="btn btn-primary">
        Create Trip
      </button>
      </>
  );
}
