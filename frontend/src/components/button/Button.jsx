import React from "react";
import styles from "./buttonStyle.module.css";

export default function Button({
  children, // The text displayed inside the button
  onClick,
  type = "button",
  className = "", // Extra classes sent from a page
  active = false, // Indicates whether the category is currently selected
}) {
  return (
    <button
      type={type}
      className={`${styles.btnPrimary} ${className} ${active ? "active" : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
