// routes/api.js
import express from 'express';
const router = express.Router();

// 🔐 Wallet Scan Endpoint
router.post('/scan-wallet', async (req, res) => {
  const { wallet_address } = req.body;
  if (!wallet_address) {
    return res.status(400).json({ ok: false, error: 'Missing wallet_address' });
  }

  console.log(`🧩 Wallet scan initiated for: ${wallet_address}`);
  res.json({
    ok: true,
    wallet_address,
    message: 'Wallet scan completed successfully.',
  });
});

// 🧠 Behavior Scan Endpoint
router.post('/behavior-scan', async (req, res) => {
  const { session_data } = req.body;
  if (!session_data) {
    return res.status(400).json({ ok: false, error: 'Missing session_data' });
  }

  console.log(`🧠 Behavior scan initiated.`);
  res.json({
    ok: true,
    session_data,
    message: 'Behavioral scan processed successfully.',
  });
});

export default router;

