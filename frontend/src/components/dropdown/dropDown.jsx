import styles from "./dropDown.module.css";

export default function Dropdown({
  label,
  id,
  value,
  onChange,
  options = [],
  required = false,
  placeholder = "Choose a Category",
  disabled = false,
}) {

  return (
    <div className={styles.fieldGroup}>
      <label htmlFor={id} className={styles.fieldLabel}>
        {label}{" "}
        {required && (
          <span className={styles.requiredStar}>*</span>
        )}
      </label>

      <div>
        <select 
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={styles.selectField}
        >
          <option value="" hidden>{placeholder}</option>  {/*doesn't show on the drop down*/}

          {options.map((option) => (
            <option 
                key={option.value} 
                value={option.value}
            >
            {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}