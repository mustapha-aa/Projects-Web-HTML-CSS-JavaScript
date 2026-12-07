# Users Management System

A simple and responsive **Users Management System** built with HTML, CSS, and JavaScript, using **Supabase REST API** as the backend to perform CRUD operations.

## 📌 About The Project

This project allows users to manage a list of users through a clean and modern interface. It demonstrates how to interact with a backend API using JavaScript's `fetch()` method and manage data stored in a Supabase database.

## Screenshot

🔗 **Live demo:** [View the website](https://mustapha-aa.github.io/Projects-Web-HTML-CSS-JavaScript/Users-Management/)

![Users Directory Screenshot](Screenshot.png)

## ✨ Features

- **Display Users:** Fetch and display users from the Supabase database.
- **Add Users:** Add new users with their name, email, and city.
- **Update Users:** Edit existing user information.
- **Delete Users:** Remove users from the database.
- **Search Users:** Search for users by name.
- **Form Validation:** Prevent submitting empty required fields.
- **Responsive Design:** Adapted to different screen sizes.
- **REST API Integration:** Perform CRUD operations using the Fetch API.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Supabase REST API
- Font Awesome

## 📂 Project Structure

```text
Users-Management/
│
├── index.html
├── Screenshot.png
├── style.css
├── script.js
└── README.md
```

## ⚙️ CRUD Operations

| Operation | HTTP Method | Description |
|---|---|---|
| Create | POST | Add a new user |
| Read | GET | Retrieve all users |
| Update | PATCH | Update user information |
| Delete | DELETE | Remove a user |

## 🚀 Getting Started

1. Clone the repository:

2. Open the project folder in VS Code.

3. Configure your Supabase project URL and publishable key in `script.js`.

4. Make sure your Supabase database contains a `users` table with the required columns.

5. Open `index.html` in your browser or use the Live Server extension.

## 🗄️ Database Structure

The project uses a Supabase table named `users` with the following columns:

| Column | Type | Description |
|---|---|---|
| id | int8 | Primary key (auto-generated) |
| name | text | User's name |
| email | text | User's email (unique) |
| city | text | User's city |

## 🔐 Security Note

This project is intended for learning and demonstration purposes.

- Use only the Supabase publishable key in frontend code.
- Never expose your Supabase secret or `service_role` key.
- Configure Row Level Security (RLS) policies carefully.
- The public CRUD policies used in a demo should not be used with real personal data.

## 🎯 Learning Objectives

Through this project, I practiced:

- Working with REST APIs.
- Using `fetch()` and handling HTTP requests.
- Understanding asynchronous JavaScript with `async/await`.
- Performing CRUD operations.
- Handling JSON responses.
- Validating form inputs.
- Managing data between the frontend and backend.
- Working with Supabase as a backend service.

---

**Developed by Mustapha-aa**