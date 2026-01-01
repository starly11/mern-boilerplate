import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Determine current file directory (ESM fix)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Log directory path
const logDir = path.join(__dirname, '..', 'logs');

// Ensure logs folder exists
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

// Create write stream for logs
const logStream = fs.createWriteStream(
    path.join(logDir, 'access.log'),
    { flags: 'a' }
);


// middeware that creates log
// we need timestamp,
// method of req
// full req url
// status code
// duration
// ip
// userAgent
export const logger = (req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
        const timestamp = new Date().toISOString();

        const log = JSON.stringify({
            timestamp,
            method: req.method,
            url: req.originalUrl,
            status: res.statusCode,
            duration: `${duration}ms`,
            ip: req.ip || req.connection.remoteAddress,
            userAgent: req.headers['user-agent'] || 'unknown'
        });

        // Write to console in dev
        if (process.env.NODE_ENV !== 'production') {
            console.log(log);
        }

        // Always write to log file
        logStream.write(log + '\n');
    });

    next();
};
