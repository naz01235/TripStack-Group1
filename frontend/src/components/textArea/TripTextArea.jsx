import React from "react";
import styles from "./TripTextArea.module.css";

export default function TripTextArea({
  label,
  id,
  value,
  onChange,
  placeholder = "Write your description here...",
  required = false,
}) {
  return (
    <div className={styles.TripTextArea}>
      <label htmlFor={id} className={styles.fieldLabel}>
        {label} {required && <span className={styles.requiredStar}>*</span>}
      </label>

      <textarea
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={styles.customTextarea}
      />
    </div>
  );
}
