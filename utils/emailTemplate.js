const baseTemplate = (content) => `
  <!DOCTYPE html>
  <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #4F46E5; color: white; padding: 20px; text-align: center; }
        .content { padding: 30px; background: #f9fafb; }
        .button { 
          display: inline-block; 
          padding: 12px 24px; 
          background: #4F46E5; 
          color: white; 
          text-decoration: none; 
          border-radius: 4px; 
          margin: 20px 0; 
        }
        .footer { 
          margin-top: 30px; 
          padding-top: 20px; 
          border-top: 1px solid #e5e7eb; 
          font-size: 12px; 
          color: #6b7280; 
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${process.env.FROM_NAME || 'Your App'}</h1>
        </div>
        <div class="content">
          ${content}
        </div>
        <div class="footer">
          <p>Best regards,<br>${process.env.FROM_NAME} Team</p>
          <p>This is an automated email. Please do not reply.</p>
        </div>
      </div>
    </body>
  </html>
`;

export const emailTemplates = {
    welcome: (name) => ({
        subject: 'Welcome!',
        html: baseTemplate(`
      <h2>Welcome, ${name}!</h2>
      <p>Thank you for joining us. We're excited to have you on board.</p>
      <a href="${process.env.CLIENT_URL}" class="button">Get Started</a>
    `)
    }),

    passwordReset: (name, resetUrl) => ({
        subject: 'Password Reset Request',
        html: baseTemplate(`
      <h2>Hi ${name},</h2>
      <p>You requested a password reset.</p>
      <a href="${resetUrl}" class="button">Reset Password</a>
      <p>This link will expire in 10 minutes.</p>
    `)
    }),

    passwordResetSuccess: (name) => ({
        subject: 'Password Reset Successful',
        html: baseTemplate(`
      <h2>Hi ${name},</h2>
      <div style="background: #10B981; color: white; padding: 12px; border-radius: 4px; margin: 20px 0;">
        ✓ Your password has been successfully reset.
      </div>
      <a href="${process.env.CLIENT_URL}/login" class="button">Login Now</a>
    `)
    }),

    emailVerification: (name, verifyUrl) => ({
        subject: 'Verify Your Email',
        html: baseTemplate(`
      <h2>Hi ${name},</h2>
      <p>Please verify your email address to complete your registration.</p>
      <a href="${verifyUrl}" class="button">Verify Email</a>
    `)
    })
};


//  ======================================== Send usage example ======================================//
// import { sendEmail } from '../utils/sendEmail.js';
// import { emailTemplates } from '../utils/emailTemplates.js';

// const { subject, html } = emailTemplates.welcome('Ali');

// await sendEmail({
//     email: 'user@example.com',
//     subject,
//     message: 'Welcome!', // fallback plain text
//     html
// });
