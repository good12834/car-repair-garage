-- Create database and import schema
CREATE DATABASE IF NOT EXISTS car_garage;
USE car_garage;

-- Import schema
SOURCE database/schema.sql;

-- Import seed data
SOURCE database/seed.sql;

-- Verify tables were created
SHOW TABLES;

-- Verify some data was inserted
SELECT COUNT(*) as user_count FROM users;
SELECT COUNT(*) as service_count FROM services;
SELECT COUNT(*) as customer_count FROM customers;