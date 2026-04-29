import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Replace with your Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyDp6MAMpZD_1wtgNAbqaYT8N7X36mNK47k",
  authDomain: "dynamic-portfolio-29fff.firebaseapp.com",
  databaseURL: "https://dynamic-portfolio-29fff-default-rtdb.firebaseio.com",
  projectId: "dynamic-portfolio-29fff",
  storageBucket: "dynamic-portfolio-29fff.firebasestorage.app",
  messagingSenderId: "66071419754",
  appId: "1:66071419754:web:67bb1e36a10e158d47a313"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = getAuth(app);

console.log("Firebase initialized ✅");
console.log("Database:", db);
console.log("Auth:", auth);