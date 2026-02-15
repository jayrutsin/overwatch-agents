const nodemailer = require('nodemailer');

/**
 * Sends a notification email for an incident using Ethereal (Fake SMTP).
 * @param {Object} incidentData - Data containing type, text, etc.
 */
async function sendEmail(incidentData) {
    try {
        // Create a test account on Ethereal
        const testAccount = await nodemailer.createTestAccount();

        // Create a transporter
        const transporter = nodemailer.createTransport({
            host: "smtp.ethereal.email",
            port: 587,
            secure: false, // true for 465, false for other ports
            auth: {
                user: testAccount.user, // generated ethereal user
                pass: testAccount.pass, // generated ethereal password
            },
        });

        const { type, text, priority } = incidentData;

        // Send mail
        const info = await transporter.sendMail({
            from: '"Ultron | Overwatch AI" <ultron@overwatch.ai>',
            to: "commander@overwatch.ai",
            subject: `🚨 [${priority}] Incident Alert: ${type}`,
            text: `Commander,\n\nA high-priority incident has been detected.\n\nType: ${type}\nPriority: ${priority}\nDescription: ${text}\n\nOverwatch System v1.1.0-ALPHA`,
            html: `
                <div style="font-family: sans-serif; padding: 20px; border: 1px solid #ff4d4d; border-radius: 8px;">
                    <h2 style="color: #ff4d4d;">🚨 EMERGENCY ALERT</h2>
                    <p><strong>Incident Type:</strong> ${type}</p>
                    <p><strong>Priority:</strong> <span style="color: red; font-weight: bold;">${priority}</span></p>
                    <p><strong>Description:</strong> ${text}</p>
                    <hr>
                    <footer style="font-size: 10px; color: #888;">Overwatch Tactical Defense System - Internal Use Only</footer>
                </div>
            `,
        });

        console.log('[Email Agent] Email sent. URL for viewing:');
        console.log(nodemailer.getTestMessageUrl(info));

        return info;
    } catch (error) {
        console.error('[Email Agent] Error sending email:', error.message);
    }
}

module.exports = { sendEmail };
