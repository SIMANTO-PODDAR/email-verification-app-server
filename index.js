const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const app = express();
app.use(cors());
dotenv.config();
app.use(express.json());

const PORT = process.env.PORT;

// ---------------------   Email Verification API
app.post('/verify-email', (req, res) => {
    const userInfo = req.body;

    if (userInfo.EmailFor == 'SignUp') {
        const { Name, Email } = userInfo;
        console.log(`Signup verification email to ${Name} at ${Email}`);
    };

    if (userInfo.EmailFor == 'LogIn') {
        const { Email } = userInfo;
        console.log(`Login verification email at ${Email}`);
    };
});


app.listen(PORT, () => {
    console.log(`Email Verification App Server running on port ${PORT}`)
});