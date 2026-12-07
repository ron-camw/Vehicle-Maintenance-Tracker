
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBH2F74wMqizJMSGeVBvB3OZ2_-zX1_nEg",
    authDomain: "vehicle-maintenance-trac-c8554.firebaseapp.com",
    projectId: "vehicle-maintenance-trac-c8554",
    storageBucket: "vehicle-maintenance-trac-c8554.firebasestorage.app",
    messagingSenderId: "691796367642",
    appId: "1:691796367642:web:2c73152b54cedd591434a3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Google Sign-In function
async function googleSignIn() {
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        console.log("Signed in as:", user.displayName);

        window.location.href = "Mainpage.html";

    } catch (error) {
        console.error("Sign-in failed:", error);
        alert(error.message);
    }
}

// Sign-in button in navigation bar
document.getElementById("signInBtn")
    .addEventListener("click", googleSignIn);

// Google sign-in button at bottom of page
document.getElementById("googleSignInBtn")
    .addEventListener("click", googleSignIn);

    console.log("Sign-in script loaded successfully");
    