// index.js
import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import apiRoutes from './routes/api.js';
import { apiKeyGuard } from './middleware/auth.js';

const app = express();

// 🧱 Core middleware
app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('tiny'));

// ⚙️ Rate limiter
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 120,            // limit each IP to 120 requests per window
});
app.use(limiter);

// 🩺 Health route for Cloud Run
app.get('/health', (req, res) => {
  res.json({ ok: true, uptime: process.uptime(), status: 'healthy' });
});

// 🔗 API routes (protected)
app.use('/v1', apiKeyGuard, apiRoutes);

// 🚀 Start server
const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ VigilTrace API (Cloud Run) listening on port ${PORT}`);
});

