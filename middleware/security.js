import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';
import hpp from 'hpp';

export const securityMiddleware = (app) => {
    // Helmet controls dozens of HTTP header settings
    app.use(
        helmet({
            crossOriginResourcePolicy: { policy: 'cross-origin' },
            contentSecurityPolicy: false, // disable CSP unless configured
        })
    );

    // Block malicious NoSQL queries like: {"$gt":""}
    app.use(mongoSanitize({
        replaceWith: '_',
        allowDots:true
    }));

    // Block HTML/script injection in user input
    app.use(xss());

    // Prevent duplicate query tampering: ?id=1&id=2
    app.use(
        hpp({
            whitelist: [], // fields that may appear multiple times
        })
    );
};
