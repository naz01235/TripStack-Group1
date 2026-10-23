import React from "react";
import "./inputBox.css";

export default function InputBox({
  label,
  id,
  name,
  value,
  onChange,
  type = "text", //default on string
  placeholder = "",
  required = false,
  maxLength,
}) {
  return (
    <div className="InputGroup">
      <label htmlFor={id} className="fieldLabel">
        {label} {required && <span className="requiredStar">*</span>}
      </label>

      <input
        type={type}
        id={id}
        name={name || id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        className="customInputBoxField input"
      />
    </div>
  );
}
