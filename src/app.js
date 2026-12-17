const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const config = require('./utils/env');
const requestLogger = require('./middlewares/logger');
const limiter = require('./middlewares/limiter');
const { metricsMiddleware, snapshot } = require('./middlewares/metrics');
const { notFound, errorHandler } = require('./middlewares/errorHandler');
const pengaduanRoutes = require('./routes/pengaduan.routes');

const app = express();

// ---------- Middleware keamanan ----------
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      // Tanpa header Origin (Postman, curl, server-to-server) tetap diizinkan
      if (!origin || config.corsOrigins.includes(origin)) return callback(null, true);
      const err = new Error(`Origin ${origin} tidak diizinkan oleh CORS`);
      err.status = 403;
      return callback(err);
    },
  })
);

// ---------- Monitoring & logging ----------
app.use(metricsMiddleware);
app.use(requestLogger);

// ---------- Rate limiter (hanya untuk /api) ----------
app.use('/api', limiter);

// ---------- Body parser ----------
app.use(express.json());

// ---------- Routes ----------
app.use('/api/pengaduan', pengaduanRoutes);

app.get('/api/info', (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      name: 'SIMADU API - Hardened (Praktikum 7 WSE)',
      version: '1.0.0',
      description: 'RESTful API pengaduan mahasiswa dengan security middleware, logging, dan monitoring',
      author: 'Angelia Rahmah',
      nim: '240104040054',
      kelas: 'TI 24 B',
      environment: config.nodeEnv,
    },
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    environment: config.nodeEnv,
    uptime_seconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/metrics', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString(), ...snapshot() });
});

// Endpoint khusus untuk menguji Global Error Handler (nonaktif di production)
if (config.nodeEnv !== 'production') {
  app.get('/api/debug/error', () => {
    throw new Error('Simulasi internal server error');
  });
}

// ---------- 404 & Global Error Handler (paling akhir) ----------
app.use(notFound);
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port} (${config.nodeEnv})`);
});

module.exports = app;
