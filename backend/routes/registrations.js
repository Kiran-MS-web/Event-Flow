const express = require('express');
const db = require('../db');
const router = express.Router();
const { isAuthenticated } = require('./auth');

// Register for an event
router.post('/:eventId', isAuthenticated, async (req, res) => {
    const eventId = req.params.eventId;
    const userId = req.session.user.id;
    const currentYear = new Date().getFullYear();

    try {
        // Check capacity
        const [eventCheck] = await db.execute('SELECT max_participants, date FROM events WHERE event_id = ?', [eventId]);
        if (eventCheck.length === 0) return res.status(404).json({ message: 'Event not found' });
        
        const [regCount] = await db.execute('SELECT COUNT(*) as count FROM registrations WHERE event_id = ? AND status = "registered"', [eventId]);
        
        if (eventCheck[0].max_participants > 0 && regCount[0].count >= eventCheck[0].max_participants) {
            return res.status(400).json({ message: 'Event is full' });
        }

        // Determine participation type based on date
        const participationType = new Date(eventCheck[0].date) < new Date() ? 'past' : 'current';

        // Insert
        await db.execute(
            'INSERT INTO registrations (user_id, event_id, year, participation_type) VALUES (?, ?, ?, ?)',
            [userId, eventId, currentYear, participationType]
        );

        // Update is_fresher status if they register for an event
        if (req.session.user.is_fresher) {
            await db.execute('UPDATE users SET is_fresher = FALSE WHERE user_id = ?', [userId]);
            req.session.user.is_fresher = 0; // update session
        }

        res.status(201).json({ message: 'Successfully registered for event' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: 'Already registered for this event' });
        }
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Cancel registration
router.post('/:eventId/cancel', isAuthenticated, async (req, res) => {
    try {
        await db.execute('UPDATE registrations SET status = "cancelled" WHERE event_id = ? AND user_id = ?', 
        [req.params.eventId, req.session.user.id]);
        res.json({ message: 'Registration cancelled' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Get user registrations
router.get('/my', isAuthenticated, async (req, res) => {
    try {
        const [registrations] = await db.execute(
            `SELECT r.*, e.event_name, e.date, e.category 
             FROM registrations r 
             JOIN events e ON r.event_id = e.event_id 
             WHERE r.user_id = ? ORDER BY e.date DESC`, 
            [req.session.user.id]
        );
        res.json(registrations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
