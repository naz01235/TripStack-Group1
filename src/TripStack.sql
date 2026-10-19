DROP DATABASE IF EXISTS TravelStack;
CREATE DATABASE TravelStack;
USE TravelStack;

CREATE TABLE Discovery (
	id int AUTO_INCREMENT PRIMARY KEY,
	linked varchar(2048),
	title varchar(50),
	description text,
	note text,
	photos json
);