import axios from "axios";
import { makeSignature } from "../security/hmac.js";

const CORE = process.env.ARCLYGHT_CORE_URL;
const SECRET = process.env.ARCLYGHT_HMAC_SECRET;

export async function verifyRequest(sample) {
  const payload = {
    actor: "user",
    intent: "login",
    context: sample ?? {},
  };

  const timestamp = Date.now().toString();
  const signature = makeSignature({ payload, timestamp, secret: SECRET });

  const res = await axios.post(
    `${CORE}/verification/api`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        "X-ArcLyght-Timestamp": timestamp,
        "X-ArcLyght-Signature": signature,
      },
      timeout: 6000,
    }
  );

  return res.data; // { decision, score, reasons }
}

