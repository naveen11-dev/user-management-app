function requireAuth(req, res, next) {
    if (req.session && req.session.admin) {
        return next();
    }

    if (req.originalUrl.startsWith('/api/')) {
        return res.status(401).json({
            success: false,
            message: 'Please log in first'
        });
    }

    return res.redirect('/login.html');
}

module.exports = requireAuth;