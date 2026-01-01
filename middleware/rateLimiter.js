import rateLimit from 'express-rate-limit';

// General API limiter
export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,     // 15 minutes
    max: 100,                     // Limit each IP to 100 requests per window
    message: 'Too many requests from this IP, please try again later',
    standardHeaders: true,
    legacyHeaders: false,
});

// Auth-specific limiter (protects login/signup brute force)
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,     // 15 minutes
    max: 5,                       // Limit IP to 5 attempts per window
    message: 'Too many login attempts, please try again later',
    standardHeaders: true,
    legacyHeaders: false,
});

// File upload limiter
export const uploadLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,     // 1 hour
    max: 10,                      // Limit IP to 10 file uploads per hour
    message: 'Too many file uploads, please try again later',
    standardHeaders: true,
    legacyHeaders: false,
});