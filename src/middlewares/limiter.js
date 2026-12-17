const rateLimit = require('express-rate-limit');
const config = require('../utils/env');

// Maks. RATE_LIMIT request per RATE_WINDOW_MINUTES menit untuk setiap IP
const limiter = rateLimit({
  windowMs: config.rateWindowMinutes * 60 * 1000,
  limit: config.rateLimitMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: { status: 'fail', message: 'Terlalu banyak request, coba lagi nanti.' },
});

module.exports = limiter;
