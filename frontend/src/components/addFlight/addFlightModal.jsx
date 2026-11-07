import React, { useState } from "react";
import { useParams } from "react-router-dom";
import styles from "./addFlight.module.css";
import DateBox from "../../components/dateBox/dateBox";
import InputBox from "../../components/inputBox/inputBox";
import TextArea from "../../components/textArea/textArea";
import Button from "../../components/button/Button";
import AirportInput from "../../components/airportInput/airportInput";

export default function AddFlightModal({ isOpen, onClose, onFlightSaved }) {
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

  if (!isOpen) return null;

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
    e.preventDefault();
    setIsSaving(true);
    try {
      const response = await fetch(
        `http://localhost:3000/api/trips/${tripId || 1}/flights`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            userId: 1,
          }),
        },
      );

      if (response.ok) {
        if (onFlightSaved) onFlightSaved();
        onClose();
      } else {
        const errData = await response.json();
        console.error("Backend validation failed:", errData.error);
      }
    } catch (err) {
      console.error("Save failed:", err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.modalContainer}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <h3 className={styles.title}>Add Flight</h3>
          <Button onClick={onClose} aria-label="Close modal">
            &times;
          </Button>
        </div>

        <form onSubmit={handleSaveFlight} className={styles.form}>
          <div className={styles.row}>
            <div className={styles.fieldGroup}>
              <AirportInput
                label="From"
                id="originCode"
                value={formData.originCode}
                onSelectCode={(code) => handleAirportSelect("originCode", code)}
                placeholder="LND"
              />
            </div>
            <div className={styles.fieldGroup}>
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
            <div className={styles.fieldGroup}>
              <DateBox
                label="From Date"
                id="departureDate"
                name="departureDate"
                value={formData.departureDate}
                onChange={handleChange}
                required={true}
              />
            </div>
            <div className={styles.fieldGroup}>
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

          <div className={styles.field}>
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

          <div className={styles.field}>
            <TextArea
              label="Note about the flight"
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Insert flight notes here..."
            />
          </div>

          <div className={styles.actions}>
            <Button
              type="submit"
              className="btn-primary"
              isLoading={isSaving}
              disabled={isSaving}
            >
              {isSaving ? "Saving Flight..." : "Save Flight"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
