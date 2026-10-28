import React, { useState } from "react";
import styles from "./addStack.module.css";
import TextArea from "../../components/textArea/textArea";
import Button from "../../components/button/Button";

export default function AddStackPage() {
  const [description, setDescription] = useState("");

  return (
    <div className={styles.container}>
      <h3 className="title">Create New Adventures</h3>

      <TextArea
        label="Trip Description / Notes"
        id="tripDescription"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add details about your itinerary, packing lists, or important travel highlights..."
        required={true}
      />

      <Button> Create </Button>
    </div>
  );
}
