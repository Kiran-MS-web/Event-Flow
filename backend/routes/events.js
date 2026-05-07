const express = require('express');
const db = require('../db');
const router = express.Router();

const { isAuthenticated } = require('./auth');

// Middleware to check admin
const isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Forbidden: Admins only' });
    }
};

// Get all events
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const [events] = await db.execute('SELECT e.*, u.name as admin_name FROM events e JOIN users u ON e.created_by = u.user_id ORDER BY e.date ASC');
        res.json(events);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Get single event
router.get('/:id', isAuthenticated, async (req, res) => {
    try {
        const [events] = await db.execute('SELECT * FROM events WHERE event_id = ?', [req.params.id]);
        if (events.length === 0) return res.status(404).json({ message: 'Event not found' });
        res.json(events[0]);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Create event (Admin)
router.post('/', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { event_name, category, description, date, max_participants } = req.body;
        const [result] = await db.execute(
            'INSERT INTO events (event_name, category, description, date, created_by, max_participants) VALUES (?, ?, ?, ?, ?, ?)',
            [event_name, category, description, date, req.session.user.id, max_participants]
        );
        res.status(201).json({ message: 'Event created', eventId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Update event (Admin)
router.put('/:id', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { event_name, category, description, date, max_participants } = req.body;
        await db.execute(
            'UPDATE events SET event_name = ?, category = ?, description = ?, date = ?, max_participants = ? WHERE event_id = ? AND created_by = ?',
            [event_name, category, description, date, max_participants, req.params.id, req.session.user.id]
        );
        res.json({ message: 'Event updated' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Delete event (Admin)
router.delete('/:id', isAuthenticated, isAdmin, async (req, res) => {
    try {
        await db.execute('DELETE FROM events WHERE event_id = ? AND created_by = ?', [req.params.id, req.session.user.id]);
        res.json({ message: 'Event deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
