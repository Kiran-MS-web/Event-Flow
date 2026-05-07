const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const router = express.Router();

// Middleware to check auth
const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        next();
    } else {
        res.status(401).json({ message: 'Unauthorized' });
    }
};

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        
        const [existing] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        // By default, a new participant is a fresher. Admin might not be, but let's default to true.
        const userRole = role === 'admin' ? 'admin' : 'participant';

        const [result] = await db.execute(
            'INSERT INTO users (name, email, password, role, is_fresher) VALUES (?, ?, ?, ?, ?)',
            [name, email, hashedPassword, userRole, true]
        );

        res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(`Login attempt for: ${email}`);
        
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            console.log(`Login failed: User ${email} not found`);
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            console.log(`Login failed: Password mismatch for ${email}`);
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Set session
        req.session.user = {
            id: user.user_id,
            name: user.name,
            role: user.role,
            is_fresher: user.is_fresher
        };
        
        console.log(`Login success: ${email} (Role: ${user.role})`);

        res.json({ message: 'Logged in', user: req.session.user });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Logout
router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({ message: 'Logout failed' });
        }
        res.clearCookie('connect.sid');
        res.json({ message: 'Logged out' });
    });
});

// Get Current User
router.get('/me', isAuthenticated, (req, res) => {
    res.json({ user: req.session.user });
});

module.exports = { router, isAuthenticated };
