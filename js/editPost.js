/*
========================================
EDIT POST JAVASCRIPT
========================================
*/

const BASE_URL = "http://localhost:8080/api";

/*
========================================
CHECK LOGIN
========================================
*/

if(localStorage.getItem("isLoggedIn") !== "true") {

    alert("Please Login First");

    window.location.href = "login.html";
}

/*
========================================
GET POST ID FROM URL
========================================
*/

const params = new URLSearchParams(
    window.location.search
);

const postId = params.get("id");

/*
========================================
LOAD EXISTING POST DATA
========================================
*/

async function loadPostData() {

    try {

        const response = await fetch(
            `${BASE_URL}/posts`
        );

        const posts = await response.json();

        const post = posts.find(
            p => p.id == postId
        );

        if(!post) {

            alert("Post Not Found");

            window.location.href =
                "dashboard.html";

            return;
        }

        document.getElementById("title")
            .value = post.title;

        document.getElementById("content")
            .value = post.content;

    } catch(error) {

        console.log(error);

        alert("Failed To Load Post");
    }
}

/*
========================================
UPDATE POST
========================================
*/

async function updatePost(event) {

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
            `${BASE_URL}/posts/${postId}`,
            {
                method: "PUT",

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

            alert("Post Updated Successfully");

            window.location.href =
                "dashboard.html";

        } else {

            alert("Failed To Update Post");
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

const editPostForm =
    document.getElementById("editPostForm");

if(editPostForm) {

    editPostForm.addEventListener(
        "submit",
        updatePost
    );
}

/*
========================================
LOAD POST DATA ON PAGE LOAD
========================================
*/

loadPostData();
