const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/send-prayer', async (req, res) => {
  const { name, email, message } = req.body;
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: `Prayer Request kutoka ${name}`,
    text: `Jina: ${name}\nEmail: ${email}\n\nOmbi:\n${message}`
  };
  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Asante! Ombi lako limetumwa.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Kuna shida.' });
  }
});

app.listen(3000, () => console.log('Backend iko live'));
