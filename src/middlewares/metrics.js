// Pengumpul metrik sederhana (in-memory) untuk endpoint /api/metrics
const startedAt = Date.now();
const state = { total: 0, byClass: { '2xx': 0, '3xx': 0, '4xx': 0, '5xx': 0 }, totalMs: 0 };

const metricsMiddleware = (req, res, next) => {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    const cls = `${Math.floor(res.statusCode / 100)}xx`;
    state.total += 1;
    state.totalMs += ms;
    if (state.byClass[cls] !== undefined) state.byClass[cls] += 1;
  });
  next();
};

const snapshot = () => {
  const mem = process.memoryUsage();
  return {
    uptime_seconds: Math.round((Date.now() - startedAt) / 1000),
    total_requests: state.total,
    requests_by_status: { ...state.byClass },
    avg_response_ms: state.total ? Number((state.totalMs / state.total).toFixed(2)) : 0,
    memory_mb: {
      rss: Number((mem.rss / 1048576).toFixed(1)),
      heap_used: Number((mem.heapUsed / 1048576).toFixed(1)),
    },
    node_version: process.version,
  };
};

module.exports = { metricsMiddleware, snapshot };
