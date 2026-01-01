import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { securityMiddleware } from './middleware/security.js';
import logger from './middleware/logger.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.set('trust proxy', 1);

// =================================== Security middleware (helmet, sanitize, xss, hpp) ========================
securityMiddleware(app);


// ================================= Parse JSON and Form data with safe size limits ============================
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));


// ============================================== Cookie parsing ===============================================
app.use(cookieParser());


// ============================================== Cors configuration ============================================
app.use(
    cors({
        origin: process.env.CLIENT_URL || 'http://localhost:5173',
        credentials: true
    })
);


// ============================================== Request loggin middleware =====================================
app.use(logger);


// ============================================= Check if server is alive or not ================================
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is healthy',
        timestamp: new Date().toISOString()
    });
});
// ======================================================= ROUTES ===========================================

                                                                    






/// ============================================================================================================ ///
/// ============================================ Global Error handler (Middleware) ================================= ///
app.use(errorHandler);



// =========================== Export app =====================
export default app;  
