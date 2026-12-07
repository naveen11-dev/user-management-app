
// Temporary user data
let users = [
    { id: 1, name: 'John', email: 'john@gmail.com' },
    { id: 2, name: 'David', email: 'david@gmail.com' },
    { id: 3, name: 'Alex', email: 'alex@gmail.com' }
];

// GET - Retrieve all users
exports.getUsers = (req, res) => {

    res.status(200).json({
        success: true,
        users: users
    });

};

// POST - Create a new user
exports.createUser = (req, res) => {

    // Receive data from request body
    const { name, email } = req.body;

    // Validate input
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: 'Name and email are required'
        });
    }

    // Create new user
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email
    };

    // Add user to array
    users.push(newUser);

    // Send response
    res.status(201).json({
        success: true,
        message: 'User created successfully',
        user: newUser
    });

};

// PUT - Update existing user
exports.updateUser = (req, res) => {

    // Get user ID from URL
    const userId = Number(req.params.id);

    // Get updated information
    const { name, email } = req.body;

    // Find user
    const user = users.find(user => user.id === userId);

    // Check if user exists
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    // Validate input
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: 'Name and email are required'
        });
    }

    // Update user
    user.name = name;
    user.email = email;

    // Send response
    res.status(200).json({
        success: true,
        message: 'User updated successfully',
        user: user
    });

};

exports.deleteUser = (req, res) => {

    // Get user ID from URL
    const userId = Number(req.params.id);

    // Find user index
    const userIndex = users.findIndex(
        user => user.id === userId
    );

    // Check if user exists
    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    // Remove user from array
    const deletedUser = users.splice(userIndex, 1);

    // Send response
    res.status(200).json({
        success: true,
        message: 'User deleted successfully',
        user: deletedUser[0]
    });

};
