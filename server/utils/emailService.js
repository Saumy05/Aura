const nodemailer = require('nodemailer');

const sendLoginAlert = async (email, name) => {
  try {
    // Note: You need to set these in your .env
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: `"Aura Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'New Login Alert - Aura',
      html: `
        <div style="font-family: sans-serif; padding: 20px; background: #050505; color: white; border-radius: 10px;">
          <h2 style="color: #00D1FF;">Hello ${name},</h2>
          <p>A new login was detected for your Aura account.</p>
          <p>Time: ${new Date().toLocaleString()}</p>
          <p>If this wasn't you, please secure your account immediately.</p>
          <hr style="border: 0; border-top: 1px solid #333;" />
          <p style="font-size: 10px; color: #555;">Sent with love by Aura AI</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Login alert sent to:', email);
  } catch (error) {
    console.error('Email Error:', error);
  }
};

module.exports = { sendLoginAlert };
