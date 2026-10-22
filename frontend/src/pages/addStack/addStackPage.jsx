import React, { useState } from "react";
import styles from "./addStack.module.css";
import TripTextArea from "../../components/textArea/TripTextArea";

export default function AddStackPage() {
  const [description, setDescription] = useState("");

  return (
    <div className="container">
      <h3 classname="title">Create New Adventures</h3>

      <TripTextArea>
        label="Trip Description / Notes" id="tripDescription" value=
        {description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add details about your itinerary, packing lists, or
        important travel highlights..." required={true}
      </TripTextArea>
    </div>
  );
}
