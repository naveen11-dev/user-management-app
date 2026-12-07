
const API_URL = '/api/users';

const userForm = document.getElementById('userForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const usersList = document.getElementById('usersList');
const submitBtn = document.getElementById('submitBtn');

// Store the ID of the user being edited
let editingUserId = null;


// GET API - Display users
async function loadUsers() {

    try {

        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Unable to load users');
        }

        usersList.replaceChildren();

        data.users.forEach(user => {

            const div = document.createElement('div');
            div.className = 'user';

            const details = document.createElement('div');

            const heading = document.createElement('h3');
            heading.textContent = user.name;

            const email = document.createElement('p');
            email.textContent = user.email;

            details.append(heading, email);

            const actions = document.createElement('div');
            actions.className = 'actions';

            // EDIT BUTTON
            const editBtn = document.createElement('button');
            editBtn.className = 'edit';
            editBtn.textContent = 'Edit';

            editBtn.addEventListener('click', () => {
                editUser(user);
            });

            // DELETE BUTTON
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete';
            deleteBtn.textContent = 'Delete';

            deleteBtn.addEventListener('click', () => {
                deleteUser(user.id);
            });

            actions.append(editBtn, deleteBtn);

            div.append(details, actions);

            usersList.appendChild(div);

        });

    } catch (error) {
        console.error('Loading users failed:', error);
    }
}


// POST / PUT API - Add or Update user
userForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const userData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim()
    };

    const url = editingUserId
        ? `${API_URL}/${editingUserId}`
        : API_URL;

    const method = editingUserId ? 'PUT' : 'POST';

    try {

        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || 'Operation failed');
            return;
        }

        alert(data.message);

        resetForm();

        loadUsers();

    } catch (error) {
        console.error('Save failed:', error);
    }

});


// EDIT USER
function editUser(user) {

    editingUserId = user.id;

    nameInput.value = user.name;
    emailInput.value = user.email;

    submitBtn.textContent = 'Update User';

    nameInput.focus();

}


// DELETE USER
async function deleteUser(id) {

    const confirmation = confirm(
        'Are you sure you want to delete this user?'
    );

    if (!confirmation) return;

    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || 'Delete failed');
            return;
        }

        alert(data.message);

        if (editingUserId === id) {
            resetForm();
        }

        loadUsers();

    } catch (error) {
        console.error('Delete failed:', error);
    }

}


// RESET FORM
function resetForm() {

    userForm.reset();

    editingUserId = null;

    submitBtn.textContent = 'Add User';

}


// Load users when page opens
loadUsers();
