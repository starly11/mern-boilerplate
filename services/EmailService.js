import { sendEmail } from './sendEmail.js';
import { emailTemplates } from './emailTemplates.js';
import logger from '../middleware/logger.js';

export const EmailService = {
    async sendWelcomeEmail(to, name) {
        const { subject, html } = emailTemplates.welcome(name);
        await this._send({ to, subject, html });
    },

    async sendPasswordResetEmail(to, name, resetUrl) {
        const { subject, html } = emailTemplates.passwordReset(name, resetUrl);
        await this._send({ to, subject, html });
    },

    async sendPasswordResetSuccessEmail(to, name) {
        const { subject, html } = emailTemplates.passwordResetSuccess(name);
        await this._send({ to, subject, html });
    },

    async sendEmailVerification(to, name, verifyUrl) {
        const { subject, html } = emailTemplates.emailVerification(name, verifyUrl);
        await this._send({ to, subject, html });
    },

    // Private helper
    async _send({ to, subject, html, message }) {
        try {
            await sendEmail({ email: to, subject, html, message: message || subject });
            logger?.info(`Email sent to ${to} with subject "${subject}"`);
        } catch (err) {
            logger?.error(`Failed to send email to ${to}: ${err.message}`);
            // Forward error to global handler
            throw new Error(`Email sending failed: ${err.message}`);
        }
    }
};

// ==========================================Usage example ==================================//
import { EmailService } from '../utils/EmailService.js';

export const signupUser = async (req, res, next) => {
    try {
        const user = await User.create(req.body);

        // Send welcome email
        await EmailService.sendWelcomeEmail(user.email, user.name);

        res.status(201).json({ success: true, data: user });
    } catch (err) {
        next(err);
    }
};
