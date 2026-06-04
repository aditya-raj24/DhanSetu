require("dotenv").config();
const nodemailer = require("nodemailer");

const transportConfig = process.env.EMAIL_PASS
  ? {
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    }
  : {
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: process.env.EMAIL_USER,
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        refreshToken: process.env.REFRESH_TOKEN,
      },
    };

const transporter = nodemailer.createTransport(transportConfig);

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error("Error connecting to email server:", error);
  } else {
    console.log("Email server is ready to send messages");
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"DhanSetu" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

const getPremiumTemplate = (title, name, mainMessage, amountText, accentColor) => `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
  <div style="background-color: ${accentColor}; padding: 32px 24px; text-align: center;">
    <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: 0.5px;">DhanSetu</h1>
    <p style="color: rgba(255, 255, 255, 0.9); margin: 8px 0 0 0; font-size: 16px;">${title}</p>
  </div>
  <div style="padding: 40px 32px;">
    <p style="margin: 0 0 16px 0; font-size: 18px; color: #1e293b; font-weight: 600;">Hello ${name},</p>
    <p style="margin: 0 0 32px 0; font-size: 16px; color: #475569; line-height: 1.6;">${mainMessage}</p>
    
    ${amountText ? `
    <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 32px;">
      <span style="display: block; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #64748b; margin-bottom: 8px; font-weight: 600;">Transaction Amount</span>
      <span style="display: block; font-size: 36px; font-weight: 800; color: ${accentColor};">${amountText}</span>
    </div>
    ` : ''}
    
    <p style="margin: 0; font-size: 14px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 24px;">
      Securely powered by DhanSetu.<br/>
      Please do not reply to this automated message.
    </p>
  </div>
</div>
`;

async function sendRegistrationEmail(userEmail, name) {
  const subject = "Welcome to DhanSetu";
  const text = `Hello ${name}, welcome to DhanSetu!`;
  const html = getPremiumTemplate("Welcome Aboard 🚀", name, "Your account has been successfully created. You are now ready to make transactions securely.", null, "#7c3aed");
  await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionEmail(userEmail, name, amount, toAccount) {
  const subject = "Transaction Successful";
  const text = `Hello ${name}, your transaction of ₹${amount} has been completed successfully!`;
  const html = getPremiumTemplate("Transfer Successful ✅", name, `Your transfer to account ending in ${toAccount.toString().slice(-4)} was securely processed and completed.`, `₹${amount}`, "#7c3aed");
  await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionFailureEmail(userEmail, name, amount, toAccount) {
  const subject = "Transaction Failed";
  const text = `Hello ${name}, your transaction of ₹${amount} has been failed!`;
  const html = getPremiumTemplate("Transfer Failed ❌", name, `Unfortunately, your recent transfer to account ending in ${toAccount.toString().slice(-4)} could not be processed. No funds were debited.`, `₹${amount}`, "#ef4444");
  await sendEmail(userEmail, subject, text, html);
}

async function sendReceivedFundsEmail(userEmail, name, amount, fromName) {
  const subject = "Funds Received Successfully";
  const text = `Hello ${name}, your account has been credited with ₹${amount} from ${fromName}.`;
  const html = getPremiumTemplate("Funds Received 💸", name, `Great news! Your account has just been credited with funds from <b>${fromName}</b>. The funds are immediately available for use.`, `+₹${amount}`, "#10b981");
  await sendEmail(userEmail, subject, text, html);
}

module.exports = {
  sendEmail,
  sendRegistrationEmail,
  sendTransactionEmail,
  sendTransactionFailureEmail,
  sendReceivedFundsEmail,
};
