// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyArpr8b_GNWN8xSAqQBaqyQ6RyRe1uuuYQ",
  authDomain: "task-manager-6e034.firebaseapp.com",
  projectId: "task-manager-6e034",
  storageBucket: "task-manager-6e034.firebasestorage.app",
  messagingSenderId: "766386813378",
  appId: "1:766386813378:web:7af7f27de94917d74e7e5b",
  measurementId: "G-VVS25RM7GH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);