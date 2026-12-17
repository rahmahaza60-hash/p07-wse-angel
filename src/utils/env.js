const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const toInt = (value, fallback) => {
  const n = parseInt(value, 10);
  return Number.isNaN(n) ? fallback : n;
};

const config = {
  port: toInt(process.env.PORT, 3000),
  nodeEnv: process.env.NODE_ENV || 'development',
  rateLimitMax: toInt(process.env.RATE_LIMIT, 100),
  rateWindowMinutes: toInt(process.env.RATE_WINDOW_MINUTES, 15),
  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
  logDir: path.resolve(__dirname, '../../', process.env.LOG_DIR || 'logs'),
};

module.exports = config;
