import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./addFlightPage.module.css";
import DateBox from "../../components/dateBox/dateBox";

export default function AddFlightPage() {
  const [formData, setFormData] = useState({
    departureDate: "",
    returnDate: "",
    originCode: "",
    destinationCode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <form>
      <DateBox
        label="Departure Date"
        id="departureDate"
        value={FormData.departureDate}
        onChange={handleChange}
        required={true}
      />
    </form>
  );
}
