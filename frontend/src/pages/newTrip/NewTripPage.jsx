import Button from "../../components/button/Button.jsx";
import "./NewTripPage.css";

export default function NewTripPage() {
  return (
    <div className="new-trip-page">
      <h2>New Trip</h2>

      <div className="create-trip-button">
        <Button>Create trip</Button>
      </div>
    </div>
  );
}