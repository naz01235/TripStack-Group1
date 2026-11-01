// About this component: The user is saving and collecting discoveries while researching their trip

import React, { useState } from 'react';
import { Bed, Car, Compass, FileText, Plane, Utensils } from 'lucide-react';
import './DiscoveryCard.css';

// connecting categories to lucide icons, might change this later but thought it might be fun!
const icons_linked = {
  Stay: Bed,
  Dining: Utensils,
  Flight: Plane,
  Activity: Compass,
  Transport: Car,
  Note: FileText,
};

export default function DiscoveryCard({ item, onDelete, onEdit }) {
  // add params
  const {} = item;
  // put initial state and setter here later
  const [] = useState(false);

  // format dates to match wireframe and look nicer
  // should go header -> badge -> actionButtons -> if onClick for onDelete & onEdit
  return;
}
