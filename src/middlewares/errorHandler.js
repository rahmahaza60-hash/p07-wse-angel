// Handler untuk route yang tidak dikenal (404 global)
const notFound = (req, res, next) => {
  const err = new Error(`Endpoint ${req.method} ${req.originalUrl} tidak ditemukan`);
  err.status = 404;
  next(err);
};

// Global error handler: harus menjadi middleware TERAKHIR
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === 'production';

  console.error(err.stack || err);

  // Body JSON yang rusak dari express.json()
  let message = err.type === 'entity.parse.failed' ? 'Body request bukan JSON yang valid' : err.message;
  // Jangan bocorkan detail error internal di production
  if (status >= 500 && isProduction) message = 'Internal Server Error';

  const body = { status: status >= 500 ? 'error' : 'fail', message: message || 'Internal Server Error' };
  if (err.details) body.errors = err.details;
  if (status >= 500 && !isProduction) body.stack = err.stack;

  res.status(status).json(body);
};

module.exports = { notFound, errorHandler };
