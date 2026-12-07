const express = require('express');
const bcrypt = require('bcryptjs');

const router = express.Router();

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const adminEmail = process.env.ADMIN_EMAIL;
        const passwordHash = process.env.ADMIN_PASSWORD_HASH;

        if (!adminEmail || !passwordHash) {
            return res.status(500).json({
                message: 'Admin login is not configured'
            });
        }

        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            email.trim().toLowerCase() !== adminEmail.trim().toLowerCase()
        ) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            passwordHash
        );

        if (!validPassword) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        req.session.regenerate((error) => {
            if (error) {
                return res.status(500).json({
                    message: 'Unable to start session'
                });
            }

            req.session.admin = true;

            req.session.save((saveError) => {
                if (saveError) {
                    return res.status(500).json({
                        message: 'Unable to save session'
                    });
                }

                res.json({
                    success: true,
                    message: 'Login successful'
                });
            });
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Server error'
        });
    }
});

router.post('/logout', (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                message: 'Unable to log out'
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            success: true,
            message: 'Logged out successfully'
        });
    });
});

module.exports = router;