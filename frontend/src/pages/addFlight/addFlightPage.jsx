import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./addFlightPage.module.css";
import DateBox from "../../components/dateBox/dateBox";
import InputBox from "../../components/inputBox/inputBox";
import TextArea from "../../components/textArea/textArea";

export default function AddFlightPage() {
  const [formData, setFormData] = useState({
    departureDate: "",
    returnDate: "",
    originCode: "",
    destinationCode: "",
    price: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="container" style={{ padding: "20px", maxWidth: "500px" }}>
      <h3 className="title">Add Flight</h3>

      <form onSubmit={(e) => e.preventDefault()}>
        <div style={{ display: "flex", gap: "16px", marginBottom: "12px" }}>
          <InputBox
            label="From"
            id="origin"
            name="origin"
            value={formData.origin}
            onChange={handleChange}
            placeholder="e.g. LHR"
            maxLength={3}
            required
          />
          <InputBox
            label="To"
            id="destination"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            placeholder="e.g. HND"
            maxLength={3}
            required
          />
        </div>

        <div style={{ display: "flex", gap: "16px", marginBottom: "12px" }}>
          <DateBox
            label="From Date"
            id="departureDate"
            value={formData.departureDate}
            onChange={handleChange}
            required
          />
          <DateBox
            label="To Date"
            id="returnDate"
            value={formData.returnDate}
            onChange={handleChange}
            required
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

        <button type="submit" className="submitBtn">
          Save Flight
        </button>
      </form>
    </div>
  );
}
