import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import sqlite3pkg from "sqlite3";
const sqlite3 = sqlite3pkg.verbose();
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));

// Outlook SMTP ayarları
const transporter = nodemailer.createTransport({
  host: "mail.starletturizm.com.tr",
  port: 587,
  secure: false, // TLS (STARTTLS) kullanımı için false olacak
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});


// Mail gönderme endpoint'i
app.post("/send-mail", async (req, res) => {
  const { name, email, telephone, message } = req.body;

  try {
    await transporter.sendMail({
      from: "info@starletturizm.com.tr",
      to: "info@starletturizm.com.tr",
      subject: "Yeni İletişim Mesajı",
      html: `
        <h3>Yeni mesaj geldi:</h3>
        <p><b>Ad:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Telefon:</b> ${telephone}</p>
        <p><b>Mesaj:</b><br/>${message}</p>
      `,
    });
    res.json({ success: true });
  } catch (error) {
    console.error("Mail gönderme hatası:", error);
    res.status(500).json({ success: false, error: "Mail gönderilemedi" });
  }
});

// SQLite bağlantısı
const db = new sqlite3.Database('./database.db');
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL
    )
  `);
});

app.listen(5001, () => console.log("Server running at http://localhost:5001"));
