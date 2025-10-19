const allowed = new Set((process.env.API_KEYS || '').split(',').map(s=>s.trim()).filter(Boolean))
export function apiKeyGuard(req,res,next){
  const key = req.header('x-api-key')
  if(!key || !allowed.has(key)) return res.status(401).json({ error:'Unauthorized: invalid or missing x-api-key'})
  next()
}
