// About this component: The user is saving and collecting discoveries while researching their trip

import React, { useState } from "react";
import { Bed, Car, Compass, FileText, Plane, Utensils } from "lucide-react";
import { formatDateToUK } from "../../../utils/dateFormatter";
import "./DiscoveryCard.css";

// connecting categories to lucide icons, might change this later but thought it might be fun!
const iconsLinked = {
  Accommodation: Bed,
  Dining: Utensils,
  Flight: Plane,
  Activity: Compass,
  Transport: Car,
  Note: FileText,
};

// "item" is the discovery that the page sends to this card.
export default function DiscoveryCard({ item }) {
  // Find the icon for this category.
  // If the category is not in the list, use the file icon instead.
  const Icon = iconsLinked[item.category] || FileText;

  // If an image fails to load (bad or fake URL), we hide it instead of showing a broken icon
  const [imageFailed, setImageFailed] = useState(false);

  // Only show an image when there is a real URL in the database and it hasn't failed 
  let showImage = true;

  if (!item.imageUrl?.trim()) {
    showImage = false; // no image URL in the database
  }

    if (imageFailed) {
    showImage = false; // the image tried to load and broke
  }
  

  return (
    // The whole card is a link. If the item has no url, it simply won't be clickable.
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="discovery-card-link"
    >
      <article className="discovery-card">
        {/* Show the image ONLY if the item has an imageUrl */}
        {showImage && (
          <img
            src={item.imageUrl}
            alt={item.title || ""}
            className="discovery-card-image"
            onError={() => setImageFailed(true)}
          />
        )}

        <div className="discovery-card-content">
          {/* Show the icon and title ONLY if the item has a title */}
          {item.title && (
            <div className="discovery-card-header">
              <Icon size={20} />
              <h3>{item.title}</h3>
            </div>
          )}

          {/* Flight details: only appear on flight items */}
          {item.route && <p className="discovery-card-text">{item.route}</p>}
          {item.dates && (
            <p className="discovery-card-text">{formatDateToUK(item.dates)}</p>
          )}
          {item.departure_date && (
            <p className="discovery-card-text">
              {formatDateToUK(item.departure_date)}
              {item.arrival_date
                ? ` - ${formatDateToUK(item.arrival_date)}`
                : ""}
            </p>
          )}

          {/* Description: only appears if the item has one */}
          {item.description &&
            !item.description.includes("Best test offer:") && (
              <p className="discovery-card-text">{item.description}</p>
            )}

          {item.description &&
            item.description.includes("Best test offer:") && (
              <p className="discovery-card-text">
                {item.description.split(" (Best test offer:")[0]}
              </p>
            )}

          {/* Web address: only appears on link items */}
          {item.type === "link" && (
            <p className="discovery-card-text discovery-card-url">{item.url}</p>
          )}

          {/* Bottom line: where it came from, and when it was saved */}
          <div className="discovery-card-footer">
            {item.source && (
              <span className="discovery-card-source">{item.source}</span>
            )}
            <span className="discovery-card-time">{item.timeAgo}</span>
          </div>
        </div>
      </article>
    </a>
  );
}
