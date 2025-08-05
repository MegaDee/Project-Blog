// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";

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

// DOM Elements
const emailInput = document.getElementById("email");
const resetPasswordButton = document.getElementById("resetPasswordButton");

// Reset Password Function
resetPasswordButton.addEventListener("click", async () => {
    const email = emailInput.value.trim();

    if (!email) {
        alert("Please enter your email address.");
        return;
    }

    try {
        // Send password reset email
        await sendPasswordResetEmail(auth, email);
        alert("Password reset email sent! Check your inbox.");
        emailInput.value = ""; // Clear the input field
    } catch (error) {
        console.error("Error resetting password:", error.message);
        alert("Error resetting password: " + error.message);
    }
});