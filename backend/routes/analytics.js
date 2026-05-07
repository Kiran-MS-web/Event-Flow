const express = require('express');
const db = require('../db');
const router = express.Router();
const { isAuthenticated } = require('./auth');

// Admin Analytics
router.get('/admin', isAuthenticated, async (req, res) => {
    if (req.session.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    
    try {
        const adminId = req.session.user.id;
        
        // Total events managed
        const [eventsCount] = await db.execute('SELECT COUNT(*) as total_events FROM events WHERE created_by = ?', [adminId]);
        
        // Total participants across all their events
        const [partsCount] = await db.execute(
            `SELECT COUNT(*) as total_participants 
             FROM registrations r 
             JOIN events e ON r.event_id = e.event_id 
             WHERE e.created_by = ? AND r.status = 'registered'`, 
            [adminId]
        );

        // Participants per event
        const [eventsStats] = await db.execute(
            `SELECT e.event_name, COUNT(r.registration_id) as participant_count 
             FROM events e 
             LEFT JOIN registrations r ON e.event_id = r.event_id AND r.status = 'registered'
             WHERE e.created_by = ? 
             GROUP BY e.event_id`, 
            [adminId]
        );

        res.json({
            total_events: eventsCount[0].total_events,
            total_participants: partsCount[0].total_participants,
            events_stats: eventsStats
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Participant Dashboard Stats
router.get('/participant', isAuthenticated, async (req, res) => {
    try {
        const userId = req.session.user.id;

        // Total events participated (registered)
        const [totalCount] = await db.execute('SELECT COUNT(*) as total FROM registrations WHERE user_id = ? AND status="registered"', [userId]);
        
        // Current vs Past events
        const [typeStats] = await db.execute(
            `SELECT participation_type, COUNT(*) as count 
             FROM registrations 
             WHERE user_id = ? AND status="registered" 
             GROUP BY participation_type`, 
            [userId]
        );

        let current = 0;
        let past = 0;
        typeStats.forEach(stat => {
            if(stat.participation_type === 'current') current = stat.count;
            if(stat.participation_type === 'past') past = stat.count;
        });

        // Winning count
        const [winCount] = await db.execute('SELECT COUNT(*) as wins FROM results WHERE user_id = ?', [userId]);

        res.json({
            total_participations: totalCount[0].total,
            current_events: current,
            past_events: past,
            total_wins: winCount[0].wins,
            is_fresher: req.session.user.is_fresher
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
