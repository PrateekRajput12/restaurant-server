const express = require("express");
const nodemailer = require("nodemailer");
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors({
    origin: "https://restaurant-five-ruby.vercel.app",
    credentials: true
}));
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Create transporter once
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD // 16-char App Password
    }
});

// API route
app.post('/send-email', async (req, res) => {
    const { name, email, phone, date, time, guests, requests } = req.body;

    try {
        await transporter.sendMail({
            from: `"Restaurant Reservation" <${process.env.EMAIL}>`,
            to: process.env.EMAIL, // your receiving email
            subject: 'New Reservation',
            text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Date: ${date}
Time: ${time}
Guests: ${guests}
Requests: ${requests}
            `
        });

        res.json({ message: 'Email sent successfully!' });
    } catch (err) {
        console.error('Email sending error:', err);
        res.status(500).json({ message: 'Failed to send email', error: err });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
