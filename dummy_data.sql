USE event_management;

-- Insert Users (Password is 'password123' for all except admin)
INSERT IGNORE INTO `users` (`user_id`, `name`, `email`, `password`, `role`, `is_fresher`) VALUES 
(2, 'Alice Smith', 'alice@example.com', '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa', 'participant', TRUE),
(3, 'Bob Johnson', 'bob@example.com', '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa', 'participant', FALSE),
(4, 'Charlie Davis', 'charlie@example.com', '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa', 'participant', TRUE),
(5, 'Diana Prince', 'diana@example.com', '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa', 'participant', FALSE),
(6, 'Admin Two', 'admin2@event.com', '$2a$10$ZIfx/r8vH6p/yK1N1l1/mOhO2/x/xO4b8g5/tN2k.6T41/9Lh5h6.', 'admin', FALSE); 

-- Insert Events
INSERT IGNORE INTO `events` (`event_id`, `event_name`, `category`, `description`, `date`, `created_by`, `max_participants`) VALUES 
(1, 'Tech Symposium 2026', 'Technical', 'Annual technology gathering showcasing latest innovations in AI, Web3, and IoT.', '2026-06-15 10:00:00', 1, 200),
(2, 'Cultural Night', 'Cultural', 'An evening full of dance, music, and dramatic performances by students.', '2026-06-16 18:00:00', 1, 500),
(3, 'Hackathon: Code Red', 'Technical', '24-hour coding marathon to solve real-world problems.', '2026-07-20 09:00:00', 6, 100),
(4, 'Annual Sports Meet', 'Sports', 'Inter-departmental sports competitions including basketball, football, and track events.', '2026-08-10 08:00:00', 1, 300),
(5, 'Art Exhibition', 'Arts', 'Showcase of student artwork, paintings, and digital illustrations.', '2026-05-25 11:00:00', 6, 50);

-- Insert Registrations
INSERT IGNORE INTO `registrations` (`registration_id`, `user_id`, `event_id`, `status`, `year`, `participation_type`) VALUES 
(1, 2, 1, 'registered', 2026, 'current'),
(2, 2, 3, 'registered', 2026, 'current'),
(3, 3, 1, 'cancelled', 2026, 'current'),
(4, 3, 2, 'registered', 2026, 'current'),
(5, 4, 3, 'registered', 2026, 'current'),
(6, 4, 4, 'registered', 2026, 'current'),
(7, 5, 2, 'registered', 2026, 'current'),
(8, 5, 5, 'registered', 2026, 'current');

-- Insert Results
INSERT IGNORE INTO `results` (`result_id`, `user_id`, `event_id`, `position`, `year`) VALUES 
(1, 2, 1, '1st', 2026),
(2, 5, 2, '1st', 2026),
(3, 3, 2, '2nd', 2026),
(4, 5, 5, '3rd', 2026);

-- Insert Admin Events Mapping
INSERT IGNORE INTO `admin_events` (`admin_id`, `event_id`) VALUES 
(1, 1),
(1, 2),
(1, 4),
(6, 3),
(6, 5);
