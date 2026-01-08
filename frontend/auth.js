console.log("auth.js LOADED");

import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

/* =========================
   SIGNUP (EMAIL + PASSWORD)
========================= */
window.signupUser = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    window.location.href = "home.html";
  } catch (err) {
    error.innerText = err.message;
  }
};

/* =========================
   LOGIN (EMAIL + PASSWORD)
========================= */
window.loginUser = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "home.html";
  } catch (err) {
    error.innerText = err.message;
  }
};

/* =========================
   AUTH GUARD
========================= */
onAuthStateChanged(auth, (user) => {
  const page = window.location.pathname;

  if (user && (page.includes("index") || page.includes("signup"))) {
    window.location.href = "home.html";
  }

  if (!user && page.includes("home")) {
    window.location.href = "index.html";
  }
});

/* =========================
   LOGOUT
========================= */
window.logoutUser = async () => {
  await signOut(auth);
  window.location.href = "index.html";
};
