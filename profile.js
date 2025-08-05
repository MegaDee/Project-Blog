// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-storage.js";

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
const storage = getStorage(app);

// DOM Elements
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profilePhone = document.getElementById("profilePhone");
const profileWebsite = document.getElementById("profileWebsite");
const profileAddress = document.getElementById("profileAddress");
const profilePictureDisplay = document.getElementById("profilePictureDisplay");
const profilePictureUpload = document.getElementById("profilePictureUpload");
const uploadButton = document.getElementById("uploadButton");
const profileImage = document.getElementById("profileImage");
const profileDropdown = document.getElementById("profileDropdown");
const logoutButton = document.getElementById("logoutButton");

// Toggle Profile Dropdown
profileImage.addEventListener("click", () => {
    profileDropdown.style.display = profileDropdown.style.display === "block" ? "none" : "block";
});

// Close dropdown when clicking outside
document.addEventListener("click", (event) => {
    if (!profileImage.contains(event.target) && !profileDropdown.contains(event.target)) {
        profileDropdown.style.display = "none";
    }
});

// Log Out Function
logoutButton.addEventListener("click", async () => {
    try {
        await signOut(auth);
        Swal.fire({
            icon: "success",
            title: "Logged Out",
            text: "You have been logged out successfully.",
        }).then(() => {
            window.location.href = "./index.html"; // Redirect to login page
        });
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong while logging out.",
        });
        console.error("Error logging out:", error);
    }
});

// Load user data
onAuthStateChanged(auth, async (user) => {
    if (user) {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
            const userData = userDoc.data();

            // Update profile section
            profileName.textContent = userData.fullName || "User Name";
            profileEmail.textContent = user.email;
            profilePhone.textContent = userData.phone || "Not provided";
            profileWebsite.textContent = userData.website || "Not provided";
            profileAddress.textContent = userData.street ? `${userData.street}, ${userData.city}, ${userData.state}, ${userData.zip}` : "Not provided";

            // Load profile picture
            if (userData.profilePicture) {
                profilePictureDisplay.src = userData.profilePicture;
                profileImage.querySelector("img").src = userData.profilePicture;
            }
        }
    } else {
        window.location.href = "./index.html"; // Redirect to login page if not authenticated
    }
});

// Upload Profile Picture
uploadButton.addEventListener("click", () => {
    profilePictureUpload.click();
});

profilePictureUpload.addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (file) {
        const user = auth.currentUser;
        const storageRef = ref(storage, `profilePictures/${user.uid}`);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);

        // Update Firestore with the new profile picture URL
        await updateDoc(doc(db, "users", user.uid), {
            profilePicture: downloadURL,
        });

        // Update the displayed profile picture
        profilePictureDisplay.src = downloadURL;
        profileImage.querySelector("img").src = downloadURL;

        Swal.fire({
            icon: "success",
            title: "Profile Picture Updated",
            text: "Your profile picture has been updated successfully!",
        });
    }
});