// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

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
const signupForm = document.getElementById("signupForm");
const fullNameInput = document.getElementById("fullName");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

// Sign Up Function
signupForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // Prevent form submission

    // Get input values
    const fullName = fullNameInput.value.trim();
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();

    // Validate inputs
    if (!fullName || !username || !email || !phone || !password || !confirmPassword) {
        alert("Please fill in all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    try {
        // Create user with email and password
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Create a Firestore document for the user
        await setDoc(doc(db, "users", user.uid), {
            fullName: fullName,
            username: username,
            email: email,
            phone: phone,
            website: "",
            street: "",
            city: "",
            state: "",
            zip: "",
        });

        console.log("User signed up and Firestore document created:", user.uid);
        alert("Sign up successful! Redirecting to the home page...");

        // Redirect to home.html after successful sign-up
        window.location.href = "./home.html";
    } catch (error) {
        console.error("Error signing up:", error.message);
        alert("Error signing up: " + error.message);
    }
});