import React from "react";
import { Calendar } from "lucide-react";
import styles from "./dateBox.module.css";

export default function DateBox({
  label,
  id,
  value,
  onChange,
  required = false,
  minDate,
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
          className="input"
        />
      </div>
    </div>
  );
}
