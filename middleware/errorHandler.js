import ApiError from '../utils/ApiError.js';

// ERROR HANDLER MIDDLEWARE
const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    let message = err.message || 'Internal Server Error';

    if (process.env.NODE_ENV !== 'test') {
        console.error('----- ERROR LOG START -----');
        console.error('Name:', err.name);
        console.error('Message:', err.message);
        console.error('Stack:', err.stack);
        console.error('Error Object:', err);
        console.error('----- ERROR LOG END -----');
    }

    // Mongodb cast error
    if (err.name === 'CastError') {
        message = 'Resource not found';
    }

    // Mongodb resources not found error22
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        message = `${field} already exists`;
    }

    // Validation error
    if (err.name === 'ValidationError') {
        const extractedErrors = Object.values(err.errors).map((v) => v.message);
        message = extractedErrors.join(', ');
    }

    // jwt error
    if (err.name === 'JsonWebTokenError') {
        message = 'Invalid token';
    }

    // token expired error
    if (err.name === 'TokenExpiredError') {
        message = 'Token expired, please login again.';
    }

    // sending json object 
    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

export default errorHandler;
