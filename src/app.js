
const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, '../public')));

// Import routes
const userRoutes = require('./routes/userRoutes');

// User APIs
app.use('/api/users', userRoutes);

module.exports = app;
