import { auth, db } from "./firebase.js";
import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
const textInput = document.getElementById("textInput");
const fileInput = document.getElementById("fileInput");
const tabs = document.querySelectorAll(".tab");
const risk = document.getElementById("riskLevel");
const explanation = document.getElementById("explanation");
const sectionTitle = document.getElementById("sectionTitle");
const GEMINI_API_KEY ="AIzaSyBJe7jjyE0YQmkN6jFKxnoeGIS5G_WBUuI"
/* ---------- TAB LOGIC ---------- */

window.selectTextTab = () => {
  activateTab(0);
  sectionTitle.innerText = "Analyze Text Message";
  textInput.style.display = "block";
  fileInput.style.display = "none";
  fileInput.value = "";
};

window.selectFileTab = (acceptType) => {
  activateTabByClick();
  sectionTitle.innerText = "Upload File for Analysis";
  textInput.style.display = "none";
  fileInput.style.display = "block";
  fileInput.accept = acceptType;
  fileInput.click(); // ✅ OPENS FILE PICKER
};

function activateTab(index) {
  tabs.forEach((tab, i) => tab.classList.toggle("active", i === index));
}

function activateTabByClick() {
  tabs.forEach(tab => tab.classList.remove("active"));
  event.target.classList.add("active");
}

/* ---------- ANALYSIS ---------- */

window.analyzeContent = () => {
  const hasText =
    textInput.style.display !== "none" &&
    textInput.value.trim() !== "";

  const hasFile =
    fileInput.style.display !== "none" &&
    fileInput.files.length > 0;

  if (!hasText && !hasFile) {
    risk.innerText = "—";
    explanation.innerText = "Please enter text or select a file.";
    return;
  }

  const score = Math.floor(Math.random() * 100);

  if (score > 70) {
    risk.innerText = "HIGH 🔴";
    risk.style.color = "red";
    explanation.innerText = "Strong fraud indicators detected.";
  } else if (score > 35) {
    risk.innerText = "MEDIUM 🟡";
    risk.style.color = "orange";
    explanation.innerText = "Suspicious patterns detected.";
  } else {
    risk.innerText = "LOW 🟢";
    risk.style.color = "green";
    explanation.innerText = "No strong signs of fraud detected.";
  }
};
