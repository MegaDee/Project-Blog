// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";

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
const signinForm = document.getElementById("signinForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// Sign In Function
signinForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // Prevent form submission

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
        alert("Please fill in both the email and password fields.");
        return;
    }

    try {
        // Sign in user with email and password
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log("User signed in:", user);
        // alert("Sign in successful! Redirecting to the home page...");

        // Redirect to home.html after successful sign-in
        window.location.href = "./home.html";
    } catch (error) {
        console.error("Error signing in:", error.message);
        alert("Error signing in: " + error.message);
    }
});