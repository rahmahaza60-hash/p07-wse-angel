const fs = require('fs');
const path = require('path');
const morgan = require('morgan');
const config = require('../utils/env');

fs.mkdirSync(config.logDir, { recursive: true });

// Log ke file logs/access.log (format Apache "combined")
const fileStream = fs.createWriteStream(path.join(config.logDir, 'access.log'), { flags: 'a' });
const accessLogger = morgan('combined', { stream: fileStream });

// Log ke console agar mudah dipantau saat development
const consoleLogger = morgan(config.nodeEnv === 'production' ? 'combined' : 'dev');

module.exports = [accessLogger, consoleLogger];
