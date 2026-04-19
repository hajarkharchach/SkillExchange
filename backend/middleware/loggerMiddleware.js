const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const loggerMiddleware = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const log = `${new Date().toISOString()} | ${req.method} | ${req.url} | ${res.statusCode} | ${duration}ms\n`;

    fs.appendFile(path.join(logDir, 'requests.log'), log, (err) => {
      if (err) console.error('Erreur écriture log:', err);
    });
  });

  next();
};

module.exports = loggerMiddleware;