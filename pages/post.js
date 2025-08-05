// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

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
const db = getFirestore(app);

// DOM Elements
const titleInput = document.getElementById("titleInput");
const storyInput = document.getElementById("storyInput");
const publishButton = document.getElementById("publishButton");

// Publish Blog Function
publishButton.addEventListener("click", async () => {
    const title = titleInput.value.trim();
    const story = storyInput.value.trim();

    if (!title || !story) {
        alert("Please fill in both the title and story fields.");
        return;
    }

    try {
        // Add the blog to Firestore
        const docRef = await addDoc(collection(db, "blogs"), {
            title: title,
            story: story,
            timestamp: new Date(),
        });

        console.log("Blog published with ID:", docRef.id);
        alert("Blog published successfully!");

        // Clear the input fields
        titleInput.value = "";
        storyInput.value = "";
    } catch (error) {
        console.error("Error publishing blog:", error);
        alert("An error occurred while publishing the blog.");
    }
});