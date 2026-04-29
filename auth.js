import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

console.log("Auth JS Loaded ✅");

window.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("login-form");

  if (!form) {
    console.log("Form not found ❌");
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    console.log("Login button clicked ✅");

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Login successful ✅");
        window.location.href = "admin.html";
      })
      .catch((error) => {
        console.error(error);
        alert(error.message);
      });
  });

});

export const logout = () => {
  signOut(auth).then(() => {
    window.location.href = "login.html";
  }).catch((error) => {
    console.error("Logout error:", error);
  });
};