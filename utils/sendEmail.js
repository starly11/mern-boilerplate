import nodemailer from 'nodemailer';
import logger from '../middleware/logger.js'; // Optional: use your logger

export const sendEmail = async ({ email, subject, message, html }) => {
    try {
        // Create transporter
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: parseInt(process.env.SMTP_PORT, 10),
            secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_EMAIL,
                pass: process.env.SMTP_PASSWORD
            }
        });

        // Email options
        const mailOptions = {
            from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
            to: email,
            subject,
            text: message,
            html: html || message
        };

        const info = await transporter.sendMail(mailOptions);

        logger?.info(`Email sent to ${email}, messageId: ${info.messageId}`);
        return info;
    } catch (err) {
        logger?.error(`Email sending failed: ${err.message}`);
        throw new Error(`Email sending failed: ${err.message}`);
    }
};
