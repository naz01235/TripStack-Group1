import React from "react";
import { Bed, Car, Compass, FileText, Plane, Utensils } from "lucide-react";
import styles from "./tripCard.css";

// connecting categories to lucide icons, might change this later but thought it might be fun!
const icons_linked = {
  Stay: Bed,
  Dining: Utensils,
  Flight: Plane,
  Activity: Compass,
  Transport: Car,
  Note: FileText,
};

export default function TripCard(item, onDelete, onEdit) {
  return;
}
