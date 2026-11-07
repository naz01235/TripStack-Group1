import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import "./MapView.css";
import "leaflet/dist/leaflet.css";
import { useState, useEffect } from 'react';
import Button from '../button/Button';

export default function MapView({ tripId }) {
    const userId = localStorage.getItem("userId");
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [markers, setMarkers] = useState([]);

    useEffect(() => {
        async function loadMarkers() {
            try {
                const response = await fetch(`http://localhost:3000/api/map/markers?userId=${userId}`);

                if (!response.ok) {
                    throw new Error("Markers could not load");
                }

                const data = await response.json();

                setMarkers(data);
            } catch (error) {
                console.error("Error loading markers:", error);
            }
        }

        if (userId) {
            loadMarkers();
        }
    }, [userId]);

    function addMarker(place) {
        const newMarker = {
            id: `${place.osm_type}=${place.osm_id}`,
            name: place.display_name,
            position: [
                Number(place.lat),
                Number(place.lon)
            ]
        };

        setMarkers((previousMarkers) => {
            if (previousMarkers.some((marker) => marker.id === newMarker.id)) {
                return previousMarkers;
            }
            return [...previousMarkers, newMarker];
        });
    }

    async function searchForPlaces(event) {
        event.preventDefault();

        if (!query.trim()) {
            return;
        }

        setLoading(true);
        setError("");
        setResults([]);

        try {
            const url = new URL(
                "https://nominatim.openstreetmap.org/search"
            );

            url.searchParams.set("q", query.trim());
            url.searchParams.set("format", "jsonv2");
            url.searchParams.set("limit", "6");

            const response = await fetch(url);
            console.log("response status", response.status)

            if (!response.ok) {
                throw new Error("Search failed.");
            }

            const data = await response.json();
            (console.log("places found", data))

            setResults(data);

            if (data.length === 0) {
                setError("Search failed. Try again.")
            }
        } catch (err) {
            setError("Could not search. Try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }

    }

    async function saveMap() {
        const userId = localStorage.getItem("userId")
        try {
            const response = await fetch(`http://localhost:3000/api/map/markers?userId=${userId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        userId: localStorage.getItem("userId"),
                        tripId: localStorage.getItem("tripId"),
                        markers: markers
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Map could not be saved");
            }

            const data = await response.json();

            console.log(data.message);
        } catch (error) {
            console.error("Error saving map:", error);
        }
    }

    return (
        <div className="map-container">
            <form onSubmit={searchForPlaces}>
                <input type="text" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search for your event" />
                <Button type="submit"> {loading ? "Searching..." : "Search"} </Button>
            </form>

            {error && <p>{error}</p>}

            {results.length > 0 && (
                <ul>
                    {results.map((place, index) => (
                        <li key={`${place.osm_type}-${place.osm_id}-${index}`}>
                            <Button onClick={() => addMarker(place)}>
                                {place.display_name}
                            </Button>

                        </li>
                    ))}
                </ul>
            )}

            <MapContainer center={[51.505, -0.09]} zoom={2} style={{ height: "500px", width: "100%" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationMarker markers={markers} setMarkers={setMarkers} />
            </MapContainer>
            <Button onClick={saveMap}> Save Map </Button>

        </div>
    );
}

function LocationMarker({ markers, setMarkers }) {
    useMapEvents({
        click(e) {
            const newMarker = {
                id: Date.now(),
                position: [e.latlng.lat, e.latlng.lng],
                name: "New Event"

            };
            setMarkers((previousMarkers) => [
                ...previousMarkers,
                newMarker
            ]);
        },
    });

    return (
        <>
            {markers.map((marker) => (
                <Marker key={marker.id} position={marker.position} eventHandlers={{
                    popupclose: () => {
                        setMarkers((previousMarkers) => previousMarkers.filter((item) => item.id !== marker.id)
                        );
                    }
                }}
                >

                    <Popup closeOnClick={false} autoClose={false}>
                        <input type="text" value={marker.name}
                            onChange={(e) => {
                                setMarkers((previousMarkers) => previousMarkers.map((item) =>
                                    item.id === marker.id ? { ...item, name: e.target.value } : item)
                                );

                            }}
                        />
                    </Popup>
                </Marker>
            ))}
        </>
    );
}



