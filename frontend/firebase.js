import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDcx3S9lqJjDeYPVI1IsAEpdOucxicUdA8",
  authDomain: "trustlens-d97ee.firebaseapp.com",
  projectId: "trustlens-d97ee",
  storageBucket: "trustlens-d97ee.appspot.com",
  messagingSenderId: "471767543590",
  appId: "1:471767543590:web:def4b893d0d5f475cbdbe7"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
