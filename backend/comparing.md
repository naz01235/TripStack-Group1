Steph
GetBoardS
http://localhost:3000/api/trips/1/board
<code>
[
{
"item_id": 1,
"trip_id": 1,
"user_id": 1,
"category": "Flight",
"title": "London to Lisbon flights",
"description": "Direct flight options for the group.",
"source_url": "https://example.com/travel/item-1",
"media_url": "https://example.com/media/item-1.jpg",
"created_at": "2026-10-28 13:23:41",
"flight_number": "BA1",
"departure_airport": "LHR",
"arrival_airport": "LIS"
},
{
"item_id": 2,
"trip_id": 1,
"user_id": 2,
"category": "Stay",
"title": "Apartment in Alfama",
"description": "Two-bedroom apartment near tram routes.",
"source_url": "https://example.com/travel/item-2",
"media_url": "https://example.com/media/item-2.jpg",
"created_at": "2026-10-28 13:23:41",
"flight_number": null,
"departure_airport": null,
"arrival_airport": null
},
{
"item_id": 3,
"trip_id": 1,
"user_id": 3,
"category": "Dining",
"title": "Seafood dinner",
"description": "Shortlist restaurants near the waterfront.",
"source_url": "https://example.com/travel/item-3",
"media_url": null,
"created_at": "2026-10-28 13:23:41",
"flight_number": null,
"departure_airport": null,
"arrival_airport": null
},
{
"item_id": 4,
"trip_id": 1,
"user_id": 1,
"category": "Transport",
"title": "Airport metro passes",
"description": "Compare metro cards with taxi fares.",
"source_url": "https://example.com/travel/item-4",
"media_url": "https://example.com/media/item-4.jpg",
"created_at": "2026-10-28 13:23:41",
"flight_number": null,
"departure_airport": null,
"arrival_airport": null
}
]
</code>

Patrizia
getBoardP
http://localhost:3000/api/board_items/1/1
<code>
{
"data": [
{
"item_id": 1,
"trip_id": 1,
"user_id": 1,
"category": "Flight",
"title": "London to Lisbon flights",
"description": "Direct flight options for the group.",
"source_url": "https://example.com/travel/item-1",
"media_url": "https://example.com/media/item-1.jpg",
"created_at": "2026-10-28 13:23:41"
},
{
"item_id": 4,
"trip_id": 1,
"user_id": 1,
"category": "Transport",
"title": "Airport metro passes",
"description": "Compare metro cards with taxi fares.",
"source_url": "https://example.com/travel/item-4",
"media_url": "https://example.com/media/item-4.jpg",
"created_at": "2026-10-28 13:23:41"
}
]
}
</code>
