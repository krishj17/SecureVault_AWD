import nodemailer from "nodemailer";

// Configure SMTP Transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST, // e.g., smtp.gmail.com or smtp.resend.com
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Send Alert email to owner (in_grace_period)
export const sendAlertEmail = async ({ ownerEmail, vaultName, gracePeriodEndsAt }) => {
    const formattedDate = new Date(gracePeriodEndsAt).toLocaleString();

    const mailOptions = {
        from: `"Digital Vault" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
        to: ownerEmail,
        subject: `ACTION REQUIRED: Vault "${vaultName}" entered Grace Period`,
        html: `
            <h2>Grace Period Notice</h2>
            <p>Your check-in timer for vault <strong>${vaultName}</strong> has expired.</p>
            <p>You must check in before <strong>${formattedDate}</strong>, or your vault contents will be released to your assigned recipients.</p>
            <br />
            <p><a href="${process.env.CLIENT_URL}/dashboard" style="background: #e53e3e; color: white; padding: 10px 15px; text-decoration: none; border-radius: 5px;">Check In Now</a></p>
        `,
    };

    return transporter.sendMail(mailOptions);
};


// Send access token link to recipients when vault releases
export const sendReleaseEmail = async ({ recipientEmail, vaultName, accessUrl }) => {
    const mailOptions = {
        from: `"Digital Vault" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
        to: recipientEmail,
        subject: `Vault Released: "${vaultName}"`,
        html: `
            <h2>Vault Access Released</h2>
            <p>You have been granted access to the contents of the vault <strong>${vaultName}</strong>.</p>
            <p>Use the secure link below to view the contents:</p>
            <br />
            <p><a href="${accessUrl}" style="background: #3182ce; color: white; padding: 10px 15px; text-decoration: none; border-radius: 5px;">Access Vault</a></p>
            <p><small>Or copy this link: ${accessUrl}</small></p>
        `,
    };

    return transporter.sendMail(mailOptions);
};