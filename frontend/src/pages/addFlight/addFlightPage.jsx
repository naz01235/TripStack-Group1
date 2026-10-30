import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./addFlightPage.module.css";
import DateBox from "../../components/dateBox/dateBox";
import InputBox from "../../components/inputBox/inputBox";
import TextArea from "../../components/textArea/textArea";
import Button from "../../components/button/Button";
import AirportInput from "../../components/airportInput/airportInput";

export default function AddFlightPage() {
  const navigate = useNavigate();
  const { tripId } = useParams();

  const [formData, setFormData] = useState({
    departureDate: "",
    returnDate: "",
    originCode: "",
    destinationCode: "",
    price: "",
    notes: "",
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleAirportSelect = (fieldName, code) => {
    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: code,
    }));
  };

  const handleSaveFlight = async (e) => {
    e.preventDefault(); // STOP RIGHT THERE MISS DEFAULT EVENT lol
    setIsSaving(true);
    try {
      const response = await fetch(`/api/trips/${tripId || 1}/flights`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        navigate(`/trips/${tripId || 1}/board`);
      }
    } catch (err) {
      console.error("Save failed:", err.message);
    } finally {
      setIsSaving(false);
    }
  };
  // need to center everything here
  return (
    <div className="container" style={{ padding: "20px", maxWidth: "500px" }}>
      <h3 className="title">Add Flight</h3>

      <form onSubmit={(e) => e.preventDefault()}>
        <div style={{ display: "flex", gap: "16px", marginBottom: "12px" }}>
          <AirportInput
            label="From"
            id="originCode"
            value={formData.originCode}
            onSelectCode={(code) => handleAirportSelect("originCode", code)}
            placeholder="e.g. LHR"
          />
          <AirportInput
            label="To"
            id="destination"
            value={formData.destinationCode}
            onSelectCode={(code) =>
              handleAirportSelect("destinationCode", code)
            }
            placeholder="e.g. HND"
          />
        </div>

        <div style={{ display: "flex", gap: "16px", marginBottom: "12px" }}>
          <DateBox
            label="From Date"
            id="departureDate"
            name="departureDate"
            value={formData.departureDate}
            onChange={handleChange}
            required={true}
          />
          <DateBox
            label="To Date"
            id="returnDate"
            name="returnDate"
            value={formData.returnDate}
            onChange={handleChange}
            required={false}
            minDate={formData.departureDate || undefined}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <InputBox
            label="Price"
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="£"
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <TextArea
            label="Note about the flight"
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Insert flight notes here..."
          />
        </div>

        <Button
          type="submit"
          className={styles.submitBtn || "submitBtn"}
          isLoading={isSaving}
          disabled={isSaving}
        >
          {isSaving ? "Saving Flight..." : "Save Flight"}
        </Button>
      </form>
    </div>
  );
}
