import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { config } from "./config/config.js";
import { verifyRequest } from "./modules/verify.js";
import { protectSession } from "./modules/protect.js";
import { generateRiskReport } from "./modules/analytics.js";



// Example route test (you can remove or modify this)
const samplePayload = {
  user: "system-check",
  module: "VigilTraceAI-Core",
  action: "verify",
};

verifyRequest(samplePayload)
  .then(() => console.log("🛡️ ArcLyght verification handshake successful."))
  .catch((err) => console.error("⚠️ ArcLyght handshake failed:", err.message));


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send(`🚀 ${config.app.name} is running in ${config.app.environment} mode`);
});

app.post("/verify", async (req, res) => {
  const result = await verifyIdentity(req.body);
  res.json(result);
});

app.post("/protect", async (req, res) => {
  const result = await protectSession(req.body);
  res.json(result);
});

app.post("/analyze", async (req, res) => {
  const result = await generateRiskReport(req.body);
  res.json(result);
});

app.listen(config.app.port, () => {
  console.log(`✅ ${config.app.name} running on port ${config.app.port}`);
});
