const nodemailer = require("nodemailer");
const dotenv=require('dotenv')
dotenv.config()
// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
 host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: 'muneebshahzad.dev@gmail.com',
    pass:"agzw fykc jzap roxm"
  },
});


const sendVerificationCode = async (toEmail, code) => {
  const verificationCode = `<b>Your verification code is: ${code}</b>`;

  try {
    const info = await transporter.sendMail({
      from: '"MG\'S Business limited" <muneebshahzad.dev@gmail.com>',
      to: toEmail,
      subject:"verify your email-account",
      text: `Your verification code is ${code}`,
      html: verificationCode,
    });

    console.log("Email sent:", info.messageId);
  } catch (error) {
    console.log("Error sending email:", error);
  }
};

module.exports = sendVerificationCode;




