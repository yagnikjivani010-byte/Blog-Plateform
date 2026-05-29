/*
========================================
POST DETAILS JAVASCRIPT
========================================
*/

const BASE_URL = "http://localhost:8080/api";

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
LOAD SINGLE POST
========================================
*/

async function loadPost() {

    try {

        const response = await fetch(
            `${BASE_URL}/posts`
        );

        const posts = await response.json();

        const post = posts.find(
            p => p.id == postId
        );

        if(!post) {

            document.getElementById(
                "postContainer"
            ).innerHTML = `

                <div class="card">

                    <h2>Post Not Found</h2>

                </div>

            `;

            return;
        }

        document.getElementById(
            "postTitle"
        ).innerText = post.title;

        document.getElementById(
            "postContent"
        ).innerText = post.content;

    } catch(error) {

        console.log(error);

        document.getElementById(
            "postContainer"
        ).innerHTML = `

            <div class="card">

                <h2>Failed To Load Post</h2>

            </div>

        `;
    }
}

/*
========================================
LOAD COMMENTS
========================================
*/

async function loadComments() {

    try {

        const response = await fetch(
            `${BASE_URL}/comments/${postId}`
        );

        const comments = await response.json();

        const commentsContainer =
            document.getElementById(
                "commentsContainer"
            );

        if(comments.length === 0) {

            commentsContainer.innerHTML = `

                <p>No Comments Yet</p>

            `;

            return;
        }

        let output = "";

        comments.forEach(comment => {

            output += `

                <div class="comment-card">

                    <p>
                        ${comment.text}
                    </p>

                </div>

            `;
        });

        commentsContainer.innerHTML = output;

    } catch(error) {

        console.log(error);

        document.getElementById(
            "commentsContainer"
        ).innerHTML = `

            <p>Failed To Load Comments</p>

        `;
    }
}

/*
========================================
ADD COMMENT
========================================
*/

async function addComment(event) {

    event.preventDefault();

    const commentText =
        document.getElementById(
            "commentText"
        ).value;

    if(commentText.trim() === "") {

        alert("Comment Cannot Be Empty");

        return;
    }

    try {

        const response = await fetch(
            `${BASE_URL}/comments`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify({

                    text: commentText,

                    post: {
                        id: postId
                    }
                })
            }
        );

        if(response.ok) {

            alert("Comment Added");

            document.getElementById(
                "commentText"
            ).value = "";

            loadComments();

        } else {

            alert("Failed To Add Comment");
        }

    } catch(error) {

        console.log(error);

        alert("Server Error");
    }
}

/*
========================================
ATTACH COMMENT FORM EVENT
========================================
*/

const commentForm =
    document.getElementById(
        "commentForm"
    );

if(commentForm) {

    commentForm.addEventListener(
        "submit",
        addComment
    );
}

/*
========================================
INITIAL PAGE LOAD
========================================
*/

loadPost();

loadComments();