import React, { useState, useEffect, useRef } from "react";
import InputBox from "../inputBox/inputBox";
import styles from "./airportInput.module.css";

export default function AirportInput({
  label,
  id,
  placeholder,
  value,
  onSelectCode,
}) {
  const [inputValue, setInputValue] = useState(value || "");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const dropDownRef = useRef(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    if (inputValue.length < 2 || !showDropdown) {
      setSuggestions([]);
      return;
    }
    // this is to offset/conserve duffel rate limits :/
    const delayDebounce = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `/api/airports/search?query=${encodeURIComponent(inputValue)}`,
        );
        if (response.ok) {
          const data = await response.json();
          setSuggestions(data);
        }
      } catch (err) {
        console.error("Error, cannot look up auto-complete values:", err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [inputValue, showDropdown]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropDownRef.current && !dropDownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleSelect = (iataCode) => {
    setInputValue(iataCode);
    onSelectCode(iataCode);
    setShowDropdown(false);
  };

  return (
    <div ref={dropDownRef} style={{ position: "relative", width: "100%" }}>
      <InputBox
        label={label}
        id={id}
        value={inputValue}
        placeholder={placeholder}
        maxLength={3}
        required
        onChange={(e) => {
          const upperVal = e.target.value.toUpperCase();
          setInputValue(upperVal);
          setShowDropdown(true);

          if (upperVal.length === 0 || upperVal.length === 3) {
            onSelectCode(upperVal);
          }
        }}
        onFocus={() => setShowDropdown(true)}
      />

      {showDropdown && (suggestions.length > 0 || loading) && (
        <ul className={styles.dropdown}>
          {loading && <li className={styles.status}>Searching...</li>}
          {!loading &&
            suggestions.map((airport) => (
              <li
                key={airport.iata_code}
                onClick={() => handleSelect(airport.iata_code)}
                className={styles.item}
              >
                <span className={styles.code}>{airport.iata_code}</span>
                <span className={styles.cityName}> — {airport.city_name}</span>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
