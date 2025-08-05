// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import { getFirestore, collection, getDocs, doc, deleteDoc, updateDoc, arrayUnion, arrayRemove } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBpzYtdTnEj4pBHuiEqnsETtH96AGlhQGI",
    authDomain: "bumble-blog.firebaseapp.com",
    projectId: "bumble-blog",
    storageBucket: "bumble-blog.firebasestorage.app",
    messagingSenderId: "882949806430",
    appId: "1:882949806430:web:71233fdcd915dbd94697cf",
    measurementId: "G-S8NQDXZ8GX",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// DOM Elements
const profileImage = document.getElementById("profileImage");
const profileDropdown = document.getElementById("profileDropdown");
const logoutButton = document.getElementById("logoutButton");
const blogList = document.getElementById("blogList");

profileImage.addEventListener("click", () => {
    profileDropdown.style.display = profileDropdown.style.display === "block" ? "none" : "block";
});

logoutButton.addEventListener("click", async () => {
    try {
        await signOut(auth);
        window.location.href = "../index.html";
    } catch (error) {
        console.error("Error logging out:", error.message);
        alert("Error logging out: " + error.message);
    }
});

async function loadBlogs() {
    const querySnapshot = await getDocs(collection(db, "blogs"));
    const currentUser = auth.currentUser;

    querySnapshot.forEach((doc) => {
        const blog = doc.data();
        const blogElement = document.createElement("div");
        blogElement.classList.add("blog");

        // Check if the current user is the author
        const isAuthor = currentUser && blog.authorId === currentUser.uid;

        // Check if the current user has liked the post
        const hasLiked = currentUser && blog.likes?.includes(currentUser.uid);

        // Ensure comments array is defined
        const comments = blog.comments || [];

        blogElement.innerHTML = `
            <h3>${blog.title}</h3>
            <p>${blog.story}</p>
            <small>Published on: ${new Date(blog.timestamp?.toDate()).toLocaleString()}</small>
            <div class="like-section">
                <button onclick="toggleLike('${doc.id}', ${hasLiked})">
                    <i class="fa-solid fa-thumbs-up"></i> ${hasLiked ? "Unlike" : "Like"} (${blog.likes?.length || 0})
                </button>
            </div>
            <div class="comment-section">
                <textarea id="commentInput-${doc.id}" placeholder="Add a comment"></textarea>
                <button onclick="addComment('${doc.id}')">Comment</button>
                <div class="comment-list" id="commentList-${doc.id}">
                    ${comments.length > 0 ? comments.slice().reverse().map(comment => `
                        <div class="comment">
                            <p>${comment.text}</p>
                            <small>By: ${comment.author}</small>
                        </div>
                    `).join("") : ""}
                </div>
            </div>
            ${isAuthor ? `
                <div class="blog-actions">
                    <button onclick="editBlog('${doc.id}')">Edit</button>
                    <button onclick="deleteBlog('${doc.id}')">Delete</button>
                </div>
            ` : ""}
        `;
        blogList.appendChild(blogElement);
    });
}

window.toggleLike = async (blogId, hasLiked) => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
        alert("Please sign in to like this post.");
        return;
    }

    const blogRef = doc(db, "blogs", blogId);
    const userId = currentUser.uid;

    try {
        if (hasLiked) {
            await updateDoc(blogRef, {
                likes: arrayRemove(userId),
            });
        } else {
            await updateDoc(blogRef, {
                likes: arrayUnion(userId),
            });
        }
        window.location.reload(); // Refresh the page to reflect changes
    } catch (error) {
        console.error("Error toggling like:", error.message);
        alert("Error toggling like: " + error.message);
    }
};

// Add Comment Function
window.addComment = async (blogId) => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
        alert("Please sign in to comment on this post.");
        return;
    }

    const commentInput = document.getElementById(`commentInput-${blogId}`);
    const commentText = commentInput.value.trim();

    if (!commentText) {
        alert("Please enter a comment.");
        return;
    }

    const blogRef = doc(db, "blogs", blogId);

    try {
        await updateDoc(blogRef, {
            comments: arrayUnion({
                text: commentText,
                author: currentUser.email,
                timestamp: new Date(),
            }),
        });
        window.location.reload(); // Refresh the page to reflect changes
    } catch (error) {
        console.error("Error adding comment:", error.message);
        alert("Error adding comment: " + error.message);
    }
};

// Edit Blog Function
window.editBlog = (blogId) => {
    // Redirect to edit page or open a modal
    alert("Edit blog with ID: " + blogId);
};

// Delete Blog Function
window.deleteBlog = async (blogId) => {
    if (confirm("Are you sure you want to delete this blog?")) {
        try {
            await deleteDoc(doc(db, "blogs", blogId));
            alert("Blog deleted successfully!");
            window.location.reload(); // Refresh the page to reflect changes
        } catch (error) {
            console.error("Error deleting blog:", error.message);
            alert("Error deleting blog: " + error.message);
        }
    }
};

// Load blogs when the page loads
onAuthStateChanged(auth, (user) => {
    if (user) {
        loadBlogs();
    } else {
        window.location.href = "../index.html"; // Redirect to login page if not authenticated
    }
});