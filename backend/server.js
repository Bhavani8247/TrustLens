const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("TrustLens backend running");
});

// Analyze endpoint
app.post("/analyze", (req, res) => {
  const text = (req.body.text || "").toLowerCase();

  let score = 0;
  let reasons = [];

  if (text.includes("click the link")) {
    score += 40;
    reasons.push("Suspicious link request");
  }

  if (text.includes("lakh") || text.includes("₹") || text.includes("rs")) {
    score += 30;
    reasons.push("Large money amount mentioned");
  }

  if (text.includes("urgent") || text.includes("immediately")) {
    score += 20;
    reasons.push("Urgency tactic");
  }

  let risk = "LOW 🟢";
  if (score >= 60) risk = "HIGH 🔴";
  else if (score >= 30) risk = "MEDIUM 🟡";

  res.json({
    risk,
    explanation:
      reasons.length > 0
        ? reasons.join(", ")
        : "No strong fraud indicators detected"
  });
});

// IMPORTANT PART 👇👇👇
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
