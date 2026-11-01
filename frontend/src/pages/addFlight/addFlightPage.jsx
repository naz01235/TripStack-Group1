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
    const name = e.target.name || e.target.id;
    const value = e.target.value;

    if (name) {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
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

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "calc(100vh - 100px)",
        width: "100vw",
        position: "absolute",
        left: 0,
        boxSizing: "border-box",
      }}
    >
      <div
        className={styles.container}
        style={{ margin: "0 auto", width: "100%", maxWidth: "420px" }}
      >
        <h3 className={styles.title} style={{ textAlign: "left" }}>
          Add Flight
        </h3>

        <form
          onSubmit={handleSaveFlight}
          style={{ width: "100%", display: "flex", flexDirection: "column" }}
        >
          <div className={styles.row} style={{ width: "100%" }}>
            <div className={styles.fieldGroup} style={{ maxWidth: "100%" }}>
              <AirportInput
                label="From"
                id="originCode"
                value={formData.originCode}
                onSelectCode={(code) => handleAirportSelect("originCode", code)}
                placeholder="LND"
              />
            </div>
            <div className={styles.fieldGroup} style={{ maxWidth: "100%" }}>
              <AirportInput
                label="To"
                id="destinationCode"
                value={formData.destinationCode}
                onSelectCode={(code) =>
                  handleAirportSelect("destinationCode", code)
                }
                placeholder="HND"
              />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.fieldGroup} style={{ maxWidth: "100%" }}>
              <DateBox
                label="From Date"
                id="departureDate"
                name="departureDate"
                value={formData.departureDate}
                onChange={handleChange}
                required={true}
              />
            </div>
            <div className={styles.fieldGroup} style={{ maxWidth: "100%" }}>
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
          </div>

          <div
            className={styles.field}
            style={{ width: "100%", marginBottom: "16px" }}
          >
            <InputBox
              label="Price"
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="£420"
            />
          </div>

          <div style={{ width: "100%", marginBottom: "24px" }}>
            <TextArea
              label="Note about the flight"
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Insert flight notes here..."
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              width: "100%",
              marginTop: "16px",
            }}
          >
            <Button
              type="submit"
              className="btn-primary"
              isLoading={isSaving}
              disabled={isSaving}
              style={{ alignSelf: "center" }}
            >
              {isSaving ? "Saving Flight..." : "Save Flight"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
