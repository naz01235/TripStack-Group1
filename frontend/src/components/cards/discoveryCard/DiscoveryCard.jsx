// About this component: The user is saving and collecting discoveries while researching their trip

import React, { useState } from 'react';
import { Bed, Car, Compass, FileText, Plane, Utensils } from 'lucide-react';
import './DiscoveryCard.css';

// ADDING THIS TO FEED FRONTEND PAGE BUT AFTER WILL NEED TO BE PULLED FROM DATABASE

const sampleItem = {
  id: 1,
  type: 'image',
  category: 'Dining',
  title: 'NameOfTheRestaurant',
  description: 'Amazing restaurant with view',
  url: 'http://www.uol.com.br',
  imageUrl: '/images/restaurant.jpg',
  timeAgo: '5d ago',
};

// connecting categories to lucide icons, might change this later but thought it might be fun!
const iconsLinked = {
  Stay: Bed,
  Dining: Utensils,
  Flight: Plane,
  Activity: Compass,
  Transport: Car,
  Note: FileText,
};

export default function DiscoveryCard({ item = sampleItem, onDelete, onEdit }) {
  // Get the correct icon for the category
  const Icon = iconsLinked[item.category];

  // put initial state and setter here later
  const [] = useState(false);

  // format dates to match wireframe and look nicer
  // should go header -> badge -> actionButtons -> if onClick for onDelete & onEdit
  return (
    <a href={item.url} target="_blank" className="discovery-card-link">
      <article className="discovery-card">
        {/* Display image if the discovery has one */}
        <img
          src={item.imageUrl}
          alt={item.title}
          className="discovery-card-image"
        />
        <div className="discovery-card-content">
          {/* Display category icon and title */}
          <div className="discovery-card-header">
            <Icon size={20} />

            <h3>{item.title}</h3>
          </div>
          <p>{item.description}</p>

          <span className="discovery-card-time">{item.timeAgo}</span>
        </div>
      </article>
    </a>
  );
}
