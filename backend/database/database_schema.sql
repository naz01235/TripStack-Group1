## this is a draft of the database, please add, change and remove anything you think we should have
DROP DATABASE IF EXISTS TripStack;

CREATE DATABASE TripStack;

USE TripStack;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(250) NOT NULL UNIQUE,
password_hash VARCHAR(255) NOT NULL,


);

CREATE TABLE trips (
    trip_id INT AUTO_INCREMENT PRIMARY KEY,
    destination_name VARCHAR(155) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    description_text TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

CREATE TABLE trip_collaborators (
    trip_id INT,
    user_id INT,
    role VARCHAR(50) DEFAULT 'editor',
    PRIMARY KEY (trip_id, user_id),
    FOREIGN KEY (trip_id) REFERENCES trips(trip_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE board_items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    trip_id INT NOT NULL,
    user_id INT NOT NULL,
    category ENUM('Dining', 'Stay', 'Flight', 'Transport') NOT NULL,
    title VARCHAR(200) NULL,
    description TEXT NULL,
    source_url VARCHAR(2048) NULL,
    media_url VARCHAR(2048)  NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
    FOREIGN KEY (trip_id) REFERENCES trips(trip_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE flight_details (
    flight_id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT NOT NULL,
    departure_airport VARCHAR(10) NOT NULL,
    arrival_airport VARCHAR(10) NOT NULL,
    departure_date DATE NOT NULL,
    arrival_date DATE NOT NULL,
    notes TEXT NULL,
    FOREIGN KEY (item_id) REFERENCES board_items(item_id) ON DELETE CASCADE
);
