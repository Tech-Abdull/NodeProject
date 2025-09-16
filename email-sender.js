// email-sender.js
const nodemailer = require("nodemailer");

// ⚠️ Use test credentials or app password
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your_email@gmail.com",  // replace
    pass: "your_app_password",     // replace (don’t use your real password)
  },
});

const mailOptions = {
  from: "your_email@gmail.com",
  to: "receiver_email@gmail.com",
  subject: "Hello from Node.js",
  text: "This is a test email sent from Node.js!",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log(error);
  }
  console.log("Email sent: " + info.response);
});
