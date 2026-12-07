
const API_URL = "/api/users";

const userTable = document.getElementById("userTable");
const totalUsers = document.getElementById("totalUsers");
const userModal = document.getElementById("userModal");
const userForm = document.getElementById("userForm");

let users = [];

// Get users from backend
async function loadUsers() {
    try {
        const response = await fetch(API_URL, {
            credentials: "include"
        });

        if (response.status === 401) {
            window.location.href = "/login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("API error");
        }

        const data = await response.json();
        users = data.users || [];

        displayUsers(users);
        totalUsers.textContent = users.length;

    } catch (error) {
        console.error("Load users error:", error);
        userTable.innerHTML = `
            <tr>
                <td colspan="4">Unable to load users.</td>
            </tr>
        `;
    }
}

// Display users
function displayUsers(userList) {
    userTable.innerHTML = "";

    if (userList.length === 0) {
        userTable.innerHTML = `
            <tr>
                <td colspan="4">No users found</td>
            </tr>
        `;
        return;
    }

    userList.forEach(user => {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = user._id || user.id;

        const nameCell = document.createElement("td");
        nameCell.textContent = user.name;

        const emailCell = document.createElement("td");
        emailCell.textContent = user.email;

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => {
            editUser(user);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => {
            deleteUser(user._id || user.id);
        });

        actionCell.append(editButton, deleteButton);
        row.append(idCell, nameCell, emailCell, actionCell);

        userTable.appendChild(row);
    });
}

// Open add-user modal
document.getElementById("addUserBtn").addEventListener("click", () => {
    userForm.reset();

    document.getElementById("userId").value = "";
    document.getElementById("modalTitle").textContent = "Add User";

    userModal.style.display = "flex";
});

// Edit user
function editUser(user) {
    document.getElementById("userId").value =
        user._id || user.id;

    document.getElementById("name").value = user.name;
    document.getElementById("email").value = user.email;

    document.getElementById("modalTitle").textContent = "Edit User";

    userModal.style.display = "flex";
}

// Add or update user
userForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = document.getElementById("userId").value;

    const userData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    if (!userData.name || !userData.email) {
        alert("Please fill in all fields.");
        return;
    }

    try {
        const url = id
            ? `${API_URL}/${encodeURIComponent(id)}`
            : API_URL;

        const response = await fetch(url, {
            method: id ? "PUT" : "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const result = await response.json().catch(() => ({}));

        if (response.status === 401) {
            window.location.href = "/login.html";
            return;
        }

        if (!response.ok) {
            throw new Error(
                result.message || result.error || "Unable to save user"
            );
        }

        userModal.style.display = "none";
        userForm.reset();

        await loadUsers();

        alert("User saved successfully!");

    } catch (error) {
        console.error("Save user error:", error);
        alert(error.message || "Error saving user. Check your API.");
    }
});

// Delete user
async function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`,
            {
                method: "DELETE",
                credentials: "include"
            }
        );

        if (response.status === 401) {
            window.location.href = "/login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Unable to delete user");
        }

        await loadUsers();

        alert("User deleted successfully!");

    } catch (error) {
        console.error("Delete user error:", error);
        alert("Error deleting user.");
    }
}

// Search users
document.getElementById("searchInput").addEventListener("input", (event) => {
    const searchValue = event.target.value.toLowerCase();

    const filteredUsers = users.filter(user =>
        String(user.name || "").toLowerCase().includes(searchValue) ||
        String(user.email || "").toLowerCase().includes(searchValue)
    );

    displayUsers(filteredUsers);
});

// Cancel modal
document.getElementById("cancelBtn").addEventListener("click", () => {
    userModal.style.display = "none";
});

// Close modal when clicking outside
userModal.addEventListener("click", (event) => {
    if (event.target === userModal) {
        userModal.style.display = "none";
    }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", async () => {
    try {
        const response = await fetch("/api/auth/logout", {
            method: "POST",
            credentials: "include"
        });

        if (!response.ok) {
            throw new Error("Logout failed");
        }

        window.location.href = "/login.html";

    } catch (error) {
        console.error("Logout error:", error);
        alert("Unable to log out. Please try again.");
    }
});

// Load users when page opens
loadUsers();
