const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();
const requireAuth = require('./middleware/authMiddleware');

const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');

app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60
    }
}));

// Login page
app.get('/', (req, res) => {
    res.redirect('/login.html');
});

// Protect dashboard pages
app.get(['/admin.html', '/index.html'], requireAuth, (req, res) => {
    const page = req.path.substring(1);

    res.sendFile(path.join(__dirname, '../public', page));
});

// Authentication API
app.use('/api/auth', authRoutes);

// Protected user APIs
app.use('/api/users', requireAuth, userRoutes);

// Serve frontend files
app.use(express.static(path.join(__dirname, '../public'), {
    index: false
}));

module.exports = app;