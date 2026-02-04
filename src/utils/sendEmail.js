import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendEmail(to, code) {
  await transporter.sendMail({
    from: `"Virtual Shop" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Tasdiqlash kodi",
    html: `<h2>Sizning tasdiqlash kodingiz</h2><h1 style="color: blue">${code}</h1><p>Kod 5 daqiqa amal qiladi</p>`,
  });
}
