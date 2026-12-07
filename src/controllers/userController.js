
const fs = require('fs');
const path = require('path');

// JSON database location
const DATA_DIR = path.join(__dirname, '../../data');
const FILE_PATH = path.join(DATA_DIR, 'users.json');

// Create database file if it doesn't exist
function initializeDatabase() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(FILE_PATH)) {
        fs.writeFileSync(FILE_PATH, '[]', 'utf8');
    }
}

// Read users from JSON file
function readUsers() {
    initializeDatabase();

    const data = fs.readFileSync(FILE_PATH, 'utf8');
    return JSON.parse(data);
}

// Save users to JSON file
function saveUsers(users) {
    initializeDatabase();

    fs.writeFileSync(
        FILE_PATH,
        JSON.stringify(users, null, 2),
        'utf8'
    );
}

// GET ALL USERS
exports.getUsers = (req, res) => {
    try {
        const users = readUsers();

        res.status(200).json({
            success: true,
            users: users
        });
    } catch (error) {
        console.error('Get users error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to retrieve users'
        });
    }
};

// CREATE USER
exports.createUser = (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Name and email are required'
            });
        }

        const users = readUsers();

        const newUser = {
            id: Date.now(),
            name: name.trim(),
            email: email.trim()
        };

        users.push(newUser);
        saveUsers(users);

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            user: newUser
        });

    } catch (error) {
        console.error('Create user error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to create user'
        });
    }
};

// UPDATE USER
exports.updateUser = (req, res) => {
    try {
        const users = readUsers();

        const userId = Number(req.params.id);

        const user = users.find(
            item => item.id === userId
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Name and email are required'
            });
        }

        user.name = name.trim();
        user.email = email.trim();

        saveUsers(users);

        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            user: user
        });

    } catch (error) {
        console.error('Update user error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to update user'
        });
    }
};

// DELETE USER
exports.deleteUser = (req, res) => {
    try {
        const users = readUsers();

        const userId = Number(req.params.id);

        const updatedUsers = users.filter(
            user => user.id !== userId
        );

        if (updatedUsers.length === users.length) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        saveUsers(updatedUsers);

        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });

    } catch (error) {
        console.error('Delete user error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to delete user'
        });
    }
};
