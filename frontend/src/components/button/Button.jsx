import React from "react";
import styles from "./buttonStyle.module.css";

export default function Button({ children, onClick, type = "button" }) {
  return (
    <button type={type} className={styles.btnPrimary} onClick={onClick}>
      {children}
    </button>
  );
}
