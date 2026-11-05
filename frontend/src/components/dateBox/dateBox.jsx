import React from "react";
import styles from "./dateBox.module.css";

export default function DateBox({
  label,
  id,
  value,
  onChange,
  required = false,
  minDate = new Date().toLocaleDateString("en-GB-u-ca-iso8601"),
}) {
  return (
    <div className={styles.fieldGroup}>
      <label htmlFor={id} className={styles.fieldLabel}>
        {label} {required && <span className={styles.requiredStar}>*</span>}
      </label>

      <div className={styles.inputIconWrapper}>
        <input
          type="date"
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          required={required}
          min={minDate}
          className={styles.input}
        />
      </div>
    </div>
  );
}
