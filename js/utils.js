/*
========================================
UTILITY FUNCTIONS
========================================
*/

/*
========================================
SHOW ALERT MESSAGE
========================================
*/

function showMessage(message) {

    alert(message);
}

/*
========================================
SHOW SUCCESS MESSAGE
========================================
*/

function showSuccess(message) {

    alert("✅ " + message);
}

/*
========================================
SHOW ERROR MESSAGE
========================================
*/

function showError(message) {

    alert("❌ " + message);
}

/*
========================================
FORMAT DATE
========================================
*/

function formatDate(dateString) {

    const date = new Date(dateString);

    return date.toLocaleDateString(
        "en-IN",
        {
            year: "numeric",
            month: "short",
            day: "numeric"
        }
    );
}

/*
========================================
TRUNCATE TEXT
========================================
*/

function truncateText(text, limit = 100) {

    if(text.length <= limit) {

        return text;
    }

    return text.substring(0, limit) + "...";
}

/*
========================================
GET URL PARAMETER
========================================
*/

function getUrlParameter(param) {

    const params =
        new URLSearchParams(
            window.location.search
        );

    return params.get(param);
}

/*
========================================
REDIRECT FUNCTION
========================================
*/

function redirect(page) {

    window.location.href = page;
}

/*
========================================
CHECK EMPTY FIELD
========================================
*/

function isEmpty(value) {

    return value.trim() === "";
}

/*
========================================
CLEAR INPUT FIELD
========================================
*/

function clearField(fieldId) {

    document.getElementById(fieldId)
        .value = "";
}

/*
========================================
CLEAR FORM
========================================
*/

function clearForm(formId) {

    document.getElementById(formId)
        .reset();
}

/*
========================================
CREATE LOADING HTML
========================================
*/

function loadingTemplate() {

    return `

        <div class="loading">

            <p>Loading...</p>

        </div>

    `;
}

/*
========================================
CREATE ERROR HTML
========================================
*/

function errorTemplate(message) {

    return `

        <div class="card">

            <h3>${message}</h3>

        </div>

    `;
}

/*
========================================
LOCAL STORAGE HELPERS
========================================
*/

function saveToStorage(key, value) {

    localStorage.setItem(
        key,
        JSON.stringify(value)
    );
}

function getFromStorage(key) {

    const data =
        localStorage.getItem(key);

    return data ? JSON.parse(data) : null;
}

function removeFromStorage(key) {

    localStorage.removeItem(key);
}

/*
========================================
CHECK LOGIN STATUS
========================================
*/

function isLoggedIn() {

    return localStorage.getItem(
        "isLoggedIn"
    ) === "true";
}

/*
========================================
LOGOUT USER
========================================
*/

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