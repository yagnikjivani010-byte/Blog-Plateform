/*
========================================
DASHBOARD JAVASCRIPT
========================================
*/

const BASE_URL = "http://localhost:8080/api";

/*
========================================
CHECK USER LOGIN
========================================
*/

if(localStorage.getItem("isLoggedIn") !== "true") {

    alert("Please Login First");

    window.location.href = "login.html";
}

/*
========================================
LOAD ALL POSTS
========================================
*/

async function loadPosts() {

    try {

        const response = await fetch(
            `${BASE_URL}/posts`
        );

        const posts = await response.json();

        const postsContainer =
            document.getElementById(
                "postsContainer"
            );

        // No Posts

        if(posts.length === 0) {

            postsContainer.innerHTML = `

                <div class="card">

                    <h3>No Posts Available</h3>

                </div>

            `;

            return;
        }

        let output = "";

        // Latest Posts First

        posts.reverse().forEach(post => {

            output += `

                <div class="card post-card">

                    <h2>
                        ${post.title}
                    </h2>

                    <p>
                        ${
                            post.content.length > 150
                            ? post.content.substring(0, 150) + "..."
                            : post.content
                        }
                    </p>

                    <div class="post-actions">

                        <a
                            href="post.html?id=${post.id}"
                            class="view-btn"
                        >
                            View
                        </a>

                        <button
                            onclick="deletePost(${post.id})"
                            class="delete-btn"
                        >
                            Delete
                        </button>

                    </div>

                </div>

            `;
        });

        postsContainer.innerHTML = output;

    } catch(error) {

        console.log(error);

        document.getElementById(
            "postsContainer"
        ).innerHTML = `

            <div class="card">

                <h3>Failed To Load Posts</h3>

            </div>

        `;
    }
}

/*
========================================
DELETE POST
========================================
*/

async function deletePost(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this post?"
    );

    if(!confirmDelete) {

        return;
    }

    try {

        const response = await fetch(
            `${BASE_URL}/posts/${id}`,
            {
                method: "DELETE"
            }
        );

        if(response.ok) {

            alert("Post Deleted");

            loadPosts();

        } else {

            alert("Failed To Delete Post");
        }

    } catch(error) {

        console.log(error);

        alert("Server Error");
    }
}

/*
========================================
LOGOUT FUNCTION
========================================
*/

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

/*
========================================
SEARCH POSTS
========================================
*/

function searchPosts() {

    const input =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    const cards =
        document.querySelectorAll(
            ".post-card"
        );

    cards.forEach(card => {

        const title =
            card.querySelector("h2")
            .innerText
            .toLowerCase();

        const content =
            card.querySelector("p")
            .innerText
            .toLowerCase();

        if(title.includes(input) ||
           content.includes(input)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";
        }
    });
}

/*
========================================
INITIAL LOAD
========================================
*/

loadPosts();