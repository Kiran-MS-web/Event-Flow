const express = require('express');
const db = require('../db');
const router = express.Router();
const { isAuthenticated } = require('./auth');

const isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Forbidden: Admins only' });
    }
};

// Add result (Admin)
router.post('/', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { user_id, event_id, position, year } = req.body;
        
        // Ensure the admin owns this event (optional check, but good for security)
        const [eventCheck] = await db.execute('SELECT * FROM events WHERE event_id = ? AND created_by = ?', [event_id, req.session.user.id]);
        if (eventCheck.length === 0) return res.status(403).json({ message: 'You do not own this event' });

        await db.execute(
            'INSERT INTO results (user_id, event_id, position, year) VALUES (?, ?, ?, ?)',
            [user_id, event_id, position, year]
        );
        res.status(201).json({ message: 'Result added successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Get results for an event
router.get('/event/:eventId', isAuthenticated, async (req, res) => {
    try {
        const [results] = await db.execute(
            `SELECT r.*, u.name as user_name 
             FROM results r JOIN users u ON r.user_id = u.user_id 
             WHERE r.event_id = ? ORDER BY r.position ASC`, 
            [req.params.eventId]
        );
        res.json(results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Get results for logged in user
router.get('/my', isAuthenticated, async (req, res) => {
    try {
        const [results] = await db.execute(
            `SELECT r.*, e.event_name 
             FROM results r JOIN events e ON r.event_id = e.event_id 
             WHERE r.user_id = ? ORDER BY r.year DESC`, 
            [req.session.user.id]
        );
        res.json(results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
