import React from "react";
import "./textArea.css";

export default function TextArea({
  label,
  id,
  value,
  onChange,
  placeholder = "Write your description here...",
  required = false,
}) {
  return (
    <div className="TextArea">
      <label htmlFor={id} className="fieldLabel">
        {label} {required && <span className="requiredStar">*</span>}
      </label>

      <textarea
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="customTextArea"
      />
    </div>
  );
}
