import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import "./MapView.css";
import "leaflet/dist/leaflet.css";
import { useState } from 'react';

export default function MapView() {
    return (
        <div className="map-container">
            <MapContainer center={[51.505, -0.09]} zoom={13} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationMarker />
            </MapContainer>
        </div>
    );
}

function LocationMarker() {
    const [position, setPosition] = useState(null)
    useMapEvents({
        click(e) {
            setPosition(e.latlng);
        },
    });

    if (position === null) {
        return null;
    }

    return (
        <Marker position={position}>
            <Popup>
                Event
            </Popup>
        </Marker>
    );
}
