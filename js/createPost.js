/*
========================================
CREATE POST JAVASCRIPT
========================================
*/

const BASE_URL = "http://localhost:8080/api";

// Check Login

if(localStorage.getItem("isLoggedIn") !== "true") {

    alert("Please Login First");

    window.location.href = "login.html";
}

/*
========================================
CREATE NEW POST
========================================
*/

async function createPost(event) {

    event.preventDefault();

    const title =
        document.getElementById("title")
        .value;

    const content =
        document.getElementById("content")
        .value;

    // Validation

    if(title.trim() === "" ||
       content.trim() === "") {

        alert("Please Fill All Fields");

        return;
    }

    try {

        const response = await fetch(
            `${BASE_URL}/posts`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify({
                    title,
                    content
                })
            }
        );

        if(response.ok) {

            alert("Post Created Successfully");

            // Clear Form

            document.getElementById("title")
                .value = "";

            document.getElementById("content")
                .value = "";

            // Redirect

            window.location.href =
                "dashboard.html";

        } else {

            alert("Failed To Create Post");
        }

    } catch(error) {

        console.log(error);

        alert("Server Error");
    }
}

/*
========================================
ATTACH FORM EVENT
========================================
*/

const createPostForm =
    document.getElementById("createPostForm");

if(createPostForm) {

    createPostForm.addEventListener(
        "submit",
        createPost
    );
}