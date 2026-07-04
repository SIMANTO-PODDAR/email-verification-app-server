const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const nodeMailer = require('nodemailer');

const app = express();
app.use(cors());
dotenv.config();
app.use(express.json());

const PORT = process.env.PORT;

// Global Transporter function for sending emails using nodemailer
const transporter = nodeMailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_ID,
        pass: process.env.APP_PASSWORD
    }
});


// ---------------------   Email Verification API
app.post('/verify-email', (req, res) => {
    const userInfo = req.body;

    if (userInfo.EmailFor == 'SignUp') {
        const { Name, Email } = userInfo;

        const mailOptions = {
            from: process.env.EMAIL_ID,
            to: Email,
            subject: 'Signup Verification Email',
            html: `<h1>Welcome ${Name}!</h1><p>Thank you for signing up.</p>`
        }

        transporter.sendMail(mailOptions);                // call transporter
    };

    if (userInfo.EmailFor == 'LogIn') {
        const { Email } = userInfo;

        const mailOptions = {
            from: process.env.EMAIL_ID,
            to: Email,
            subject: 'Login Attempt Notification',
            html: `<h1> Login Attempt</h1><p>We noticed a login attempt to your account.</p>`
        }

        transporter.sendMail(mailOptions);                // call transporter
    };
});


app.listen(PORT, () => {
    console.log(`Email Verification App Server running on port ${PORT}`)
});