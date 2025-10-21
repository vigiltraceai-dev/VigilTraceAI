// ~/VigilTraceAI/VigilTraceAI/security/hmac.js
import crypto from "node:crypto";

/**
 * Create a secure HMAC signature using SHA-256.
 * @param {Object} options
 * @param {Object|string} options.payload - The request payload (object or string)
 * @param {string} options.timestamp - Unix timestamp as a string
 * @param {string} options.secret - Base64 encoded secret key
 * @returns {string} Hex-encoded HMAC signature
 */
export function makeSignature({ payload, timestamp, secret }) {
  try {
    const body = typeof payload === "string" ? payload : JSON.stringify(payload);
    const data = `${timestamp}.${body}`;
    const key = Buffer.from(secret, "base64");
    return crypto.createHmac("sha256", key).update(data).digest("hex");
  } catch (err) {
    console.error("[HMAC] Signature generation failed:", err.message);
    return "";
  }
}

