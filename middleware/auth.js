// middleware/auth.js
export function apiKeyGuard(req, res, next) {
  const validKey = process.env.API_KEY || 'VT_live_demo_key_1';
  const providedKey = req.headers['x-api-key'];

  if (!providedKey || providedKey !== validKey) {
    return res.status(401).json({
      ok: false,
      error: 'Unauthorized: Invalid or missing API key',
    });
  }

  next();
}
