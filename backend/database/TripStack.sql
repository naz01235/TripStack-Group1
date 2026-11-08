DROP DATABASE IF EXISTS TripStack;
CREATE DATABASE TripStack;
USE TripStack;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(250) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NULL
);

INSERT INTO users (name, email)
VALUES
("Amelia Hart", "amelia.hart@example.com"),
("Oliver Bennett", "oliver.bennett@example.com"),
("Isla Morgan", "isla.morgan@example.com"),
("Noah Clarke", "noah.clarke@example.com"),
("Ava Patel", "ava.patel@example.com"),
("George Wilson", "george.wilson@example.com"),
("Mia Thompson", "mia.thompson@example.com"),
("Leo Brooks", "leo.brooks@example.com"),
("Sophia Turner", "sophia.turner@example.com"),
("Jack Evans", "jack.evans@example.com"),
("Emily Foster", "emily.foster@example.com"),
("Harry Collins", "harry.collins@example.com"),
("Grace Mitchell", "grace.mitchell@example.com"),
("Oscar Reed", "oscar.reed@example.com"),
("Lily Hughes", "lily.hughes@example.com"),
("Daniel Price", "daniel.price@example.com"),
("Chloe Ward", "chloe.ward@example.com"),
("Ethan Murphy", "ethan.murphy@example.com"),
("Freya Scott", "freya.scott@example.com"),
("Thomas Kelly", "thomas.kelly@example.com"),
("TEST", "test.user@example.com");

CREATE TABLE trips (
    trip_id INT AUTO_INCREMENT PRIMARY KEY,
    destination_name VARCHAR(155) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    description_text TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

INSERT INTO trips (destination_name, start_date, end_date, description_text)
VALUES
("Lisbon, Portugal", "2027-04-10", "2027-04-15", "City break with food tours and coastal day trips."),
("Kyoto, Japan", "2027-05-02", "2027-05-12", "Temples, gardens and local food experiences."),
("Reykjavik, Iceland", "2027-02-14", "2027-02-19", "Winter escape for geothermal pools and northern lights."),
("Barcelona, Spain", "2027-06-07", "2027-06-13", "Architecture, beaches and tapas."),
("Rome, Italy", "2027-09-03", "2027-09-09", "Museums, historical sights and restaurants."),
("Edinburgh, Scotland", "2027-08-20", "2027-08-24", "Long weekend exploring the festival and old town."),
("Amsterdam, Netherlands", "2027-03-18", "2027-03-22", "Cycling, museums and canal walks."),
("test destination - Cardiff", "2027-07-10", "2027-07-12", "test description for end-to-end search and editing."),
("Madagascar", "2025-10-05", "2025-10-15", "Wildlife adventures, exploring rainforests, lemur spotting and relaxing on beautiful beaches."),
("Maldives", "2025-11-10", "2025-11-17", "Tropical getaway with snorkelling, diving, island hopping and relaxing in overwater villas."),
("Mexico", "2025-12-03", "2025-12-12", "Exploring Mexico City, visiting Mayan ruins, discovering local markets and enjoying authentic Mexican food."),
("New York, USA", "2025-04-20", "2025-04-26", "City break exploring Manhattan, Central Park, Times Square, museums and Broadway shows.");

CREATE TABLE trip_collaborators (
    trip_id INT,
    user_id INT,
    role VARCHAR(50) DEFAULT 'editor',
    PRIMARY KEY (trip_id, user_id),
    FOREIGN KEY (trip_id) REFERENCES trips(trip_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

INSERT INTO trip_collaborators (trip_id, user_id, role)
VALUES
(1, 1, "owner"),
(1, 2, "editor"),
(1, 3, "viewer"),
(2, 4, "owner"),
(2, 5, "editor"),
(2, 6, "editor"),
(3, 7, "owner"),
(3, 8, "editor"),
(4, 9, "owner"),
(4, 10, "editor"),
(4, 11, "viewer"),
(5, 12, "owner"),
(5, 13, "editor"),
(6, 14, "owner"),
(6, 15, "editor"),
(7, 1, "editor"),
(7, 5, "owner"),
(7, 10, "viewer"),
(8, 21, "test-owner"),
(8, 2, "editor");


CREATE TABLE board_items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    trip_id INT NOT NULL,
    user_id INT NOT NULL,
    category ENUM(
        'Dining',
        'Activity',
        'Accommodation',
        'Flight',
        'Transport',
        'Note',
        'Link',
        'Image'
    ) NOT NULL,
    title VARCHAR(200) NULL,
    description TEXT NULL,
    source_url VARCHAR(2048) NULL,
    media_url VARCHAR(2048) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
    FOREIGN KEY (trip_id) REFERENCES trips(trip_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);


INSERT INTO board_items (trip_id, user_id, category, title, description, source_url, media_url)
VALUES
(1, 1, "Flight", "London to Lisbon flights", "Direct flight options for the group.", "https://example.com/travel/item-1", "https://example.com/media/item-1.jpg"),
(1, 2, "Accommodation", "Apartment in Alfama", "Two-bedroom apartment near tram routes.", "https://example.com/travel/item-2", "https://example.com/media/item-2.jpg"),
(1, 3, "Dining", "Seafood dinner", "Shortlist restaurants near the waterfront.", "https://example.com/travel/item-3", NULL),
(1, 1, "Transport", "Airport metro passes", "Compare metro cards with taxi fares.", "https://example.com/travel/item-4", "https://example.com/media/item-4.jpg"),
(2, 4, "Flight", "Manchester to Osaka", "Flight with a connection; rail onward to Kyoto.", "https://example.com/travel/item-5", "https://example.com/media/item-5.jpg"),
(2, 5, "Accommodation", "Kyoto guesthouse", "Traditional-style accommodation near Gion.", "https://example.com/travel/item-6", NULL),
(2, 6, "Dining", "Ramen and izakaya list", "Save casual food recommendations.", "https://example.com/travel/item-7", "https://example.com/media/item-7.jpg"),
(2, 4, "Transport", "Japan rail transfer", "Transfer from Kansai airport to Kyoto.", "https://example.com/travel/item-8", "https://example.com/media/item-8.jpg"),
(3, 7, "Flight", "London to Keflavik", "Morning flight to Iceland.", "https://example.com/travel/item-9", NULL),
(3, 8, "Accommodation", "Central Reykjavik hotel", "Walkable hotel close to the harbour.", "https://example.com/travel/item-10", "https://example.com/media/item-10.jpg"),
(3, 7, "Transport", "Airport coach", "Return shuttle booking options.", "https://example.com/travel/item-11", "https://example.com/media/item-11.jpg"),
(4, 9, "Flight", "Leeds to Barcelona", "Compare flight times and luggage rules.", "https://example.com/travel/item-12", NULL),
(4, 10, "Accommodation", "Eixample apartment", "Apartment close to metro stations.", "https://example.com/travel/item-13", "https://example.com/media/item-13.jpg"),
(4, 11, "Dining", "Tapas night", "Group dinner shortlist.", "https://example.com/travel/item-14", "https://example.com/media/item-14.jpg"),
(4, 9, "Transport", "T-casual tickets", "Local transport ticket options.", "https://example.com/travel/item-15", NULL),
(5, 12, "Flight", "London to Rome", "Nonstop flight to Fiumicino.", "https://example.com/travel/item-16", "https://example.com/media/item-16.jpg"),
(5, 13, "Accommodation", "Hotel near Monti", "Comfortable rooms and easy sightseeing.", "https://example.com/travel/item-17", "https://example.com/media/item-17.jpg"),
(5, 12, "Dining", "Pasta restaurant", "Dinner booking suggestions.", "https://example.com/travel/item-18", NULL),
(6, 14, "Accommodation", "Old Town hotel", "Central accommodation for festival events.", "https://example.com/travel/item-19", "https://example.com/media/item-19.jpg"),
(6, 15, "Dining", "Scottish tasting menu", "Dinner options for the weekend.", "https://example.com/travel/item-20", "https://example.com/media/item-20.jpg"),
(6, 14, "Transport", "Train to Edinburgh", "Rail options from Leeds.", "https://example.com/travel/item-21", NULL),
(7, 5, "Flight", "Manchester to Amsterdam", "Short direct flight.", "https://example.com/travel/item-22", "https://example.com/media/item-22.jpg"),
(7, 1, "Accommodation", "Canal-side hotel", "Hotel near the museum district.", "https://example.com/travel/item-23", "https://example.com/media/item-23.jpg"),
(7, 10, "Transport", "Bike rental", "Daily bike-hire options.", "https://example.com/travel/item-24", NULL),
(7, 5, "Dining", "Indonesian rijsttafel", "Find a restaurant that takes group bookings.", "https://example.com/travel/item-25", "https://example.com/media/item-25.jpg"),
(8, 21, "Flight", "test flight to Cardiff", "test flight board item for integration testing.", "https://example.com/test/item-26", "https://example.com/test/media-26.jpg"),
(8, 21, "Accommodation", "test accommodation", "test Accommodation board item.", "https://example.com/test/item-27", NULL),
(8, 21, "Dining", "test restaurant", "test dining board item.", "https://example.com/test/item-28", "https://example.com/test/media-28.jpg"),
(8, 21, "Transport", "test airport transfer", "test transport board item.", "https://example.com/test/item-29", "https://example.com/test/media-29.jpg"),
(2, 4, "Dining", "NameOfTheRestaurant", "Amazing Resto with view", "https://www.instagram.com", "/images/restaurant.jpg"),
(2, 4, "Note", NULL, "Here I just wanted to include a massive amount of text", NULL, NULL),
(2, 4, "Link", NULL, "Here is a website link", "https://www.websitelink.com", NULL),
(2, 4, "Image", "Photo Uploaded", NULL, NULL, "/images/bali.jpg"),
(2, 4, "Accommodation", "NameOfHotel", "Amazing 5 star Hotel", "https://www.tiktok.com", "/images/hotel.jpg"),
(2, 4, "Flight", "Flight", "London - Tokyo | Oct12 - Oct 22 | I found this direct flight that seems reasonable", NULL, NULL);


CREATE TABLE flight_details (
    flight_id INT AUTO_INCREMENT PRIMARY KEY,
    board_item_id INT NOT NULL,
    flight_number VARCHAR(20) NOT NULL,
    departure_airport VARCHAR(3) NOT NULL,
    arrival_airport VARCHAR(3) NOT NULL,
    departure_date DATE NOT NULL,
    arrival_date DATE NOT NULL,
    price DECIMAL(10, 2) NULL,
    notes TEXT NULL,
    FOREIGN KEY (board_item_id) REFERENCES board_items(item_id) ON DELETE CASCADE
);

INSERT INTO flight_details (board_item_id, flight_number, departure_airport, arrival_airport, departure_date, arrival_date, price, notes)
VALUES
(1, 'TP-1351', 'LHR', 'LIS', '2027-04-10', '2027-04-15', 145.00, 'Direct flight options for the group.'),
(5, 'EK-022', 'MAN', 'KIX', '2027-05-02', '2027-05-12', 890.50, 'Flight with a connection in Dubai; rail onward to Kyoto.'),
(9, 'FI-451', 'LHR', 'KEF', '2027-02-14', '2027-02-19', 210.00, 'Morning flight to Iceland.'),
(12, 'FR-2484', 'LBA', 'BCN', '2027-06-07', '2027-06-13', 95.00, 'Compare flight times and luggage rules.'),
(16, 'AZ-203', 'LHR', 'FCO', '2027-09-03', '2027-09-09', 185.20, 'Nonstop flight to Fiumicino.'),
(22, 'KL-1074', 'MAN', 'AMS', '2027-03-18', '2027-03-22', 120.00, 'Short direct flight.'),
(26, 'DF-77', 'LHR', 'CWL', '2026-10-12', '2026-10-22', 75.00, 'test flight board item for integration testing.');

CREATE INDEX idx_board_items_trip_id ON board_items(trip_id);
CREATE INDEX idx_trip_collaborators_user_id ON trip_collaborators(user_id);

CREATE TABLE map_markers (
    marker_id INT AUTO_INCREMENT PRIMARY KEY,
    trip_id INT NOT NULL,
    user_id INT NOT NULL,
    place_name VARCHAR(255) NOT NULL,
    latitude DECIMAL(10, 7) NOT NULL,
    longitude DECIMAL(10, 7) NOT NULL,
    osm_type VARCHAR(20) NULL,
    osm_id BIGINT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trip_id) REFERENCES trips(trip_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);