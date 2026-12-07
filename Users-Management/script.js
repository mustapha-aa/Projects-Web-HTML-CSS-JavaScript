
// ==============================
// SELECT ELEMENTS
// ==============================

const container = document.getElementById("users-container");

const message = document.getElementById("message");

const loadButton = document.getElementById("loadUsers");




const SUPABASE_URL = "https://gwttwbqtsraylhhlatvs.supabase.co";
const SUPABASE_KEY = "sb_publishable_W96WIfvY72BzX5who9aCxQ__2wwbyuc";

const API_URL = `${SUPABASE_URL}/rest/v1/users`;


// ==============================
// GET USERS FROM API
// ==============================

let users = [];

function showUsers(users){
    // Clear previous users
    container.innerHTML = "";
    // Display users
    users.forEach((user) => {
        // Create card
        const card = document.createElement("div");
        card.classList.add("user-card");
        // Add user information
        card.innerHTML = `
            <div class="user-avatar">
                ${user.name.charAt(0).toUpperCase()}
            </div>
            <h2>${user.name}</h2>
            <p class="user-email">
                <i class="fa-regular fa-envelope"></i>
                ${user.email}
            </p>
            <p class="user-city">
                <i class="fa-regular fa-compass"></i>
                ${user.city}
            </p>
            <button type="button" class="btn" id="update-user" onclick="openUpdateUser(${user.id})" >Update</button>
            <button type="button" class="btn" id="delete-user" onclick="deleteUser(${user.id})" >Delete</button>
        `;
        
        // Add card to container
        container.appendChild(card);
    });
}

async function getUsers() {

    try {

        // Loading message
        message.style.display = "block";
        message.textContent = "Loading users...";

        loadButton.disabled = true;

        // Fetch API
        const response = await fetch(API_URL, {
            method: "GET",
            headers: {
                "apikey": SUPABASE_KEY,
            }
        });

        // Check response
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        // Convert JSON to JavaScript
        users = await response.json();

        // show Users
        showUsers(users);

        message.textContent = "Users loaded successfully!";
        setTimeout(() => {
            message.style.display = "none";
        }, 1000);

    } catch (error) {

        message.textContent = error.message;

    } finally {

        loadButton.disabled = false;

    }

}


// ==============================
// BUTTON EVENT
// ==============================

loadButton.addEventListener("click", getUsers);


// ==============================
// INITIAL LOAD
// ==============================

getUsers();



// ==============================
// ADD USERS FROM API
// ==============================

const name_input = document.getElementById('name');
const email_input = document.getElementById('email');
const city_input = document.getElementById('city');

const addUser_btn = document.getElementById('add-user');

async function addUser() {
    try{
        let name = name_input.value.trim();
        let email = email_input.value.trim();
        let city = city_input.value.trim();

        if (name === "" || email === "") {
            alert("Please fill in all required fields!");
            return;
        }

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": SUPABASE_KEY,
                "Prefer": "return=representation"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                city: city})
        });

        // Check response
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Failed to add user");
        }

        const newUser = await response.json();

        alert("User added successfully!");
        addUserPage.style.display = "none";
        addUserForm.reset();

        return newUser;

    } catch (error) {
        alert("Error: " + error.message);
        console.error("Error:", error.message);

    }
}

const addUserForm = document.getElementById('Add-user-form');

addUserForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    await addUser();
    await getUsers();
});


// show and close page Add User
const showAddUserPage_btn = document.getElementById("show-AddUsers");
const addUserPage = document.getElementById("add-users-section");
const closeAddUserPage_btn = document.getElementById("closeAddUserPage");


showAddUserPage_btn.addEventListener("click", () => {
    addUserPage.style.display = "flex";
});


closeAddUserPage_btn.addEventListener("click", () => {
    addUserPage.style.display = "none";
    addUserForm.reset();
});


// ==============================
// Update USERS FROM API
// ==============================

const updateUserPage = document.getElementById('update-users-section');
const closeUpdateUserPagee_btn = document.getElementById('closeUpdateUserPage');

closeUpdateUserPagee_btn.addEventListener("click", () => {
    updateUserPage.style.display = "none";
});


const edit_name = document.getElementById('edit-name');
const edit_email = document.getElementById('edit-email');
const edit_city = document.getElementById('edit-city');

const updateUserForm = document.getElementById('update-user-form');

let selectedUserId = null;
function openUpdateUser(userId) {
    // Find the selected user
    const user = users.find(user => user.id === userId);

    if (!user) return;

    // Store user ID
    selectedUserId = userId;

    // Fill inputs with old data
    edit_name.value = user.name;
    edit_email.value = user.email;
    edit_city.value = user.city || "";

    // Show update form
    updateUserPage.style.display = "flex";
}

async function updateUser() {
    try {
        const name = edit_name.value.trim();
        const email = edit_email.value.trim();
        const city = edit_city.value.trim();

        if (name === "" || email === "") {
            alert("Please fill in all required fields!");
            return;
        }

        const response = await fetch(`${API_URL}?id=eq.${selectedUserId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "apikey": SUPABASE_KEY,
                "Prefer": "return=representation"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                city: city
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update user");
        }

        const updatedUser = await response.json();


        alert("User updated successfully!");

        updateUserForm.reset();
        updateUserPage.style.display = "none";

        selectedUserId = null;

        await getUsers();

        return updatedUser;

    } catch(error) {
        alert("Error: " + error.message);
        console.error("Error:", error.message);
    }
    
}

updateUserForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    await updateUser();

});



// ==============================
// Delete USERS FROM API
// ==============================

async function deleteUser(userId){
    try {
        if (!confirm("Are you sure you want to delete this user?")) {
            return;
        }
        const response = await fetch(`${API_URL}?id=eq.${userId}`, {
            method: "DELETE",
            headers: {
                "apikey": SUPABASE_KEY
            }
        });
    
        if (!response.ok) {
            throw new Error("Failed to delete user");
        }
    
        alert("User deleted successfully!");
    
        await getUsers();

    } catch (error){
        alert("Error: " + error.message);
        console.error("Error:", error);
    }
    
}




// ==============================
// SEARCH USERS
// ==============================

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase().trim();

    let filteredUsers = [];

    users.forEach((user) => {
        if (user.name.toLowerCase().includes(searchValue)) {
            filteredUsers.push(user);
        }
    });

    showUsers(filteredUsers);
});