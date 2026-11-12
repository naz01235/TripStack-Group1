import React, { useState, useRef } from "react";
import { useParams } from "react-router-dom";
import styles from "./addFlight.module.css";
import DateBox from "../../components/dateBox/dateBox";
import InputBox from "../../components/inputBox/inputBox";
import TextArea from "../../components/textArea/textArea";
import Button from "../../components/button/Button";
import AirportInput from "../../components/airportInput/airportInput";
import { playModalEntrance, playModalExit } from "../../utils/modalAnimation";
import { useGSAP } from "@gsap/react";

const startFormData = {
  departureDate: "",
  returnDate: "",
  originCode: "",
  destinationCode: "",
  price: "",
  notes: "",
};

export default function AddFlightModal({ isOpen, onClose, onFlightSaved }) {
  const { tripId } = useParams();

  const [formData, setFormData] = useState(startFormData);

  const [isSaving, setIsSaving] = useState(false);

  const backdropRef = useRef(null);
  const modalRef = useRef(null);

  useGSAP(() => {
    if (isOpen) {
      playModalEntrance(backdropRef.current, modalRef.current);
    }
  }, [isOpen]);

  const handleAnimateClose = () => {
    setFormData(startFormData);
    playModalExit(backdropRef.current, modalRef.current, onClose);
  };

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

    const dynamicUserId = localStorage.getItem("userId");

    try {
      const response = await fetch(
        `http://localhost:3000/api/trips/${tripId}/flights`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            userId: dynamicUserId,
          }),
        },
      );

      if (response.ok) {
        setFormData(startFormData);
        if (onFlightSaved) await onFlightSaved();
        handleAnimateClose();
      }
    } catch (err) {
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className={styles.backdrop}
      ref={backdropRef}
      onClick={handleAnimateClose}
    >
      <div
        className={styles.modalContainer}
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <h3 className={styles.title}>Add Flight</h3>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleAnimateClose();
            }}
            aria-label="Close modal"
          >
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
