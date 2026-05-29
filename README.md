````markdown id="u9x4mk"
# Blog Platform

A full-stack Blog Platform built using HTML, CSS, JavaScript, Java Spring Boot, and MySQL.

This project allows users to:

- Register and login
- Create blog posts
- Edit and delete posts
- View blog details
- Add comments like social media platforms
- Interact with other users

---

# Features

## User Authentication

- User Registration
- User Login
- Logout Functionality
- JWT Authentication

---

## Blog Features

- Create Blog Posts
- Edit Blog Posts
- Delete Blog Posts
- View All Posts
- View Single Post

---

## Comment System

- Real-time comments
- Instagram-style comment section
- Multiple user comments
- Scrollable comment area

---

# Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript

---

## Backend

- Java
- Spring Boot
- Spring Security
- JWT Authentication

---

## Database

- MySQL

---

# Project Structure

```text
blog-platform/
│
├── backend/
│   ├── src/main/java/com/blog
│   │   ├── controller
│   │   ├── model
│   │   ├── repository
│   │   ├── security
│   │   ├── dto
│   │   ├── exception
│   │   └── BlogApplication.java
│   │
│   ├── src/main/resources
│   │   └── application.properties
│   │
│   ├── pom.xml
│   └── blogdb.sql
│
├── frontend/
│   ├── css
│   ├── js
│   ├── images
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   └── post.html
│
└── README.md
```

---

# Setup Instructions

# 1. Clone Project

```bash
git clone https://github.com/your-username/blog-platform.git
```

---

# 2. Create MySQL Database

Open MySQL and run:

```sql
CREATE DATABASE blogdb;
```

Import:

```text
blogdb.sql
```

---

# 3. Configure Database

Open:

```text
backend/src/main/resources/application.properties
```

Update:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

---

# 4. Run Backend

Open terminal inside backend folder:

```bash
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

---

# 5. Run Frontend

Open:

```text
frontend/index.html
```

using Live Server extension in VS Code.

---

# API Endpoints

## Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

---

## Post APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/posts | Get All Posts |
| POST | /api/posts | Create Post |
| PUT | /api/posts/{id} | Update Post |
| DELETE | /api/posts/{id} | Delete Post |

---

## Comment APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/comments/{postId} | Get Comments |
| POST | /api/comments | Add Comment |

---

# Screenshots

## Home Page

- Modern responsive UI
- Blog cards
- Navigation bar

---

## Dashboard

- Create post form
- Manage posts
- Delete functionality

---

## Comments Section

- Social media style comments
- User interaction section

---

# Security

- Spring Security
- JWT Authentication
- Password Encryption
- Protected Routes

---

# Future Improvements

- User Profile Page
- Like System
- Image Upload
- Categories & Tags
- Dark Mode
- Search Feature

---

# Author

Developed by:

```text
Your Name
```

---

# License

This project is licensed under the MIT License.

---
````

