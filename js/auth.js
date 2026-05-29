/*
========================================
AUTHENTICATION JAVASCRIPT
========================================
*/

// Check User Login Status

function isUserLoggedIn() {

    return localStorage.getItem("isLoggedIn") === "true";
}

// Save User Login

function loginUserSession(email) {

    localStorage.setItem(
        "isLoggedIn",
        "true"
    );

    localStorage.setItem(
        "userEmail",
        email
    );
}

// Get Logged User Email

function getLoggedInUser() {

    return localStorage.getItem(
        "userEmail"
    );
}

// Logout User

function logout() {

    localStorage.removeItem(
        "isLoggedIn"
    );

    localStorage.removeItem(
        "userEmail"
    );

    alert("Logged Out Successfully");

    window.location.href =
        "login.html";
}

// Redirect If Not Logged In

function requireLogin() {

    if(!isUserLoggedIn()) {

        alert("Please Login First");

        window.location.href =
            "login.html";
    }
}

// Redirect Logged In User

function redirectIfLoggedIn() {

    if(isUserLoggedIn()) {

        window.location.href =
            "dashboard.html";
    }
}

/*
========================================
REGISTER USER
========================================
*/

async function register(event) {

    event.preventDefault();

    const username =
        document.getElementById("username")
        .value;

    const email =
        document.getElementById("email")
        .value;

    const password =
        document.getElementById("password")
        .value;

    // Validation

    if(username.trim() === "" ||
       email.trim() === "" ||
       password.trim() === "") {

        alert("Please Fill All Fields");

        return;
    }

    try {

        const response = await fetch(
            "http://localhost:8080/api/auth/register",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify({
                    username,
                    email,
                    password
                })
            }
        );

        if(response.ok) {

            alert("Registration Successful");

            window.location.href =
                "login.html";

        } else {

            alert("Registration Failed");
        }

    } catch(error) {

        console.log(error);

        alert("Server Error");
    }
}

/*
========================================
LOGIN USER
========================================
*/

async function login(event) {

    event.preventDefault();

    const email =
        document.getElementById("email")
        .value;

    const password =
        document.getElementById("password")
        .value;

    if(email.trim() === "" ||
       password.trim() === "") {

        alert("Please Fill All Fields");

        return;
    }

    try {

        const response = await fetch(
            "http://localhost:8080/api/auth/login",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.text();

        if(data === "Login Success") {

            loginUserSession(email);

            alert("Login Successful");

            window.location.href =
                "dashboard.html";

        } else {

            alert("Invalid Credentials");
        }

    } catch(error) {

        console.log(error);

        alert("Server Error");
    }
}

/*
========================================
AUTO PAGE SECURITY
========================================
*/

// Protect Dashboard Page

if(window.location.pathname.includes(
    "dashboard.html"
)) {

    requireLogin();
}

// Prevent Logged User From Visiting Login/Register

if(window.location.pathname.includes(
    "login.html"
) ||
window.location.pathname.includes(
    "register.html"
)) {

    // Optional:
    // redirectIfLoggedIn();
}