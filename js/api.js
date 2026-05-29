const BASE_URL = "http://localhost:8080/api";

/*
========================================
COMMON API FUNCTION
========================================
*/

async function apiRequest(
    endpoint,
    method = "GET",
    data = null
) {

    const options = {

        method: method,

        headers: {
            "Content-Type": "application/json"
        }
    };

    // Add Request Body

    if(data) {

        options.body = JSON.stringify(data);
    }

    try {

        const response = await fetch(
            BASE_URL + endpoint,
            options
        );

        // Handle JSON Response

        const contentType =
            response.headers.get("content-type");

        if(contentType &&
           contentType.includes("application/json")) {

            return await response.json();
        }

        // Handle Text Response

        return await response.text();

    } catch(error) {

        console.log("API Error:", error);

        throw error;
    }
}

/*
========================================
AUTH APIs
========================================
*/

// Register User

async function registerUser(userData) {

    return await apiRequest(
        "/auth/register",
        "POST",
        userData
    );
}

// Login User

async function loginUser(loginData) {

    return await apiRequest(
        "/auth/login",
        "POST",
        loginData
    );
}

/*
========================================
POST APIs
========================================
*/

// Get All Posts

async function getPosts() {

    return await apiRequest("/posts");
}

// Create Post

async function createPost(postData) {

    return await apiRequest(
        "/posts",
        "POST",
        postData
    );
}

// Update Post

async function updatePost(id, postData) {

    return await apiRequest(
        `/posts/${id}`,
        "PUT",
        postData
    );
}

// Delete Post

async function deletePost(id) {

    return await apiRequest(
        `/posts/${id}`,
        "DELETE"
    );
}

/*
========================================
COMMENT APIs
========================================
*/

// Get Comments By Post ID

async function getComments(postId) {

    return await apiRequest(
        `/comments/${postId}`
    );
}

// Add Comment

async function addComment(commentData) {

    return await apiRequest(
        "/comments",
        "POST",
        commentData
    );
}

/*
========================================
UTILITY FUNCTIONS
========================================
*/

// Save Login Status

function saveLogin(email) {

    localStorage.setItem(
        "isLoggedIn",
        "true"
    );

    localStorage.setItem(
        "userEmail",
        email
    );
}

// Logout User

function logoutUser() {

    localStorage.removeItem(
        "isLoggedIn"
    );

    localStorage.removeItem(
        "userEmail"
    );

    window.location.href =
        "login.html";
}

// Check Login

function checkLogin() {

    return localStorage.getItem(
        "isLoggedIn"
    );
}