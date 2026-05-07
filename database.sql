-- -----------------------------------------------------
-- Database schema for Event Management System
-- -----------------------------------------------------

CREATE DATABASE IF NOT EXISTS `event_management`;
USE `event_management`;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS `users` (
    `user_id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(150) NOT NULL UNIQUE,
    `password` VARCHAR(255) NOT NULL,
    `role` ENUM('admin', 'participant') NOT NULL DEFAULT 'participant',
    `is_fresher` BOOLEAN NOT NULL DEFAULT TRUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Events Table
CREATE TABLE IF NOT EXISTS `events` (
    `event_id` INT AUTO_INCREMENT PRIMARY KEY,
    `event_name` VARCHAR(255) NOT NULL,
    `category` VARCHAR(100) NOT NULL,
    `description` TEXT,
    `date` DATETIME NOT NULL,
    `created_by` INT NOT NULL,
    `max_participants` INT NOT NULL DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`created_by`) REFERENCES `users`(`user_id`) ON DELETE CASCADE
);

-- 3. Registrations Table
CREATE TABLE IF NOT EXISTS `registrations` (
    `registration_id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `event_id` INT NOT NULL,
    `status` ENUM('registered', 'cancelled') NOT NULL DEFAULT 'registered',
    `year` YEAR NOT NULL,
    `participation_type` ENUM('current', 'past') NOT NULL DEFAULT 'current',
    `registered_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`user_id`) ON DELETE CASCADE,
    FOREIGN KEY (`event_id`) REFERENCES `events`(`event_id`) ON DELETE CASCADE,
    UNIQUE KEY `unique_registration` (`user_id`, `event_id`)
);

-- 4. Results Table
CREATE TABLE IF NOT EXISTS `results` (
    `result_id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `event_id` INT NOT NULL,
    `position` VARCHAR(50) NOT NULL, -- e.g. "1st", "2nd", "3rd", "Participation"
    `year` YEAR NOT NULL,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`user_id`) ON DELETE CASCADE,
    FOREIGN KEY (`event_id`) REFERENCES `events`(`event_id`) ON DELETE CASCADE
);

-- 5. Admin_Event Mapping Table (if multiple admins manage the same event)
CREATE TABLE IF NOT EXISTS `admin_events` (
    `admin_id` INT NOT NULL,
    `event_id` INT NOT NULL,
    PRIMARY KEY (`admin_id`, `event_id`),
    FOREIGN KEY (`admin_id`) REFERENCES `users`(`user_id`) ON DELETE CASCADE,
    FOREIGN KEY (`event_id`) REFERENCES `events`(`event_id`) ON DELETE CASCADE
);

-- Insert dummy admin account for testing
-- password is 'admin123' (hashed via bcrypt: $2a$10$xyz...)
-- We'll just insert a raw user without password, or rather wait for you to register via API.
-- Actually, let's insert a dummy admin where password is 'admin123'
INSERT IGNORE INTO `users` (`name`, `email`, `password`, `role`, `is_fresher`) 
VALUES ('Super Admin', 'admin@event.com', '$2a$10$ZIfx/r8vH6p/yK1N1l1/mOhO2/x/xO4b8g5/tN2k.6T41/9Lh5h6.', 'admin', FALSE);
