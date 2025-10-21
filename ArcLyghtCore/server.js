// ArcLyghtCore/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Simple log directory
const logDir = "./logs";
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

// ✅ Verification endpoint
app.post("/verification/api", async (req, res) => {
  const timestamp = new Date().toISOString();
  const payload = req.body || {};

  console.log(`\n🧠 [ArcLyght Core] Verification Request at ${timestamp}`);
  console.log("🔍 Payload:", payload);

  // Write verification attempt to log
  const logEntry = {
    timestamp,
    status: "success",
    payload: payload,
    message: "Verification handshake received successfully",
  };

  fs.appendFileSync(
    path.join(logDir, "core_verification.log"),
    JSON.stringify(logEntry) + "\n"
  );

  // Respond with handshake data
  res.status(200).json({
    status: "verified",
    core: "ArcLyght",
    environment: process.env.NODE_ENV || "development",
    timestamp,
  });
});

// ✅ Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "ArcLyght Core is online and operational.",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
  });
});

// 🔐 Error handler
app.use((err, req, res, next) => {
  console.error("❌ Internal Error:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

// 🚀 Start server
const PORT = process.env.ARCLYGHT_PORT || 8081;
app.listen(PORT, () => {
  console.log(`🧠 ArcLyght Core running on port ${PORT}`);
});
