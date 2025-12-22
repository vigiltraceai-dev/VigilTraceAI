import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { verifySignature } from "./security/hmac.js";
import { encLog } from "./logger/audit.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

const PORT = Number(process.env.ARCLYGHT_CORE_PORT || 8081);
const SECRET = process.env.ARCLYGHT_HMAC_SECRET;

// Simple risk engine: tune these for production
function scorePayload(payload) {
  // Example heuristic only:
  const s = 50
    + (payload?.context?.ip === "127.0.0.1" ? 20 : 0)
    + (payload?.intent === "login" ? 10 : 0);
  const score = Math.max(0, Math.min(100, s));
  let decision = "allow";
  if (score >= 70 && score < 85) decision = "challenge";
  if (score >= 85) decision = "deny";
  return { score, decision, reasons: ["demo_scoring"] };
}

app.post("/verification/api", (req, res) => {
  const timestamp = req.header("X-ArcLyght-Timestamp");
  const signature = req.header("X-ArcLyght-Signature");
  const payload   = req.body;

  const sigCheck = verifySignature({ payload, timestamp, secret: SECRET, signature });
  if (!sigCheck.ok) {
    encLog({ event: "verify", status: "fail", reason: sigCheck.reason });
    return res.status(401).json({ decision: "deny", reason: sigCheck.reason });
  }

  const result = scorePayload(payload);
  encLog({ event: "verify", status: "ok", decision: result.decision, score: result.score });
  return res.json(result);
});

app.get("/", (_req, res) => res.json({ ok: true, core: "ArcLyght Core" }));

app.listen(PORT, () => {
  console.log(`🔐 ArcLyght Core running on ${PORT}`);
});
