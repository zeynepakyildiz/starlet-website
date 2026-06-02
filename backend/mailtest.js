import nodemailer from "nodemailer";

async function testMail() {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: "odadakiherseyibenimlekirdi@gmail.com",
      pass: "ixxkwftjkesqrpir"
    },
  });

  try {
    const info = await transporter.sendMail({
      from: `"Test Mail" <odadakiherseyibenimlekirdi@gmail.com>`,
      to: "odadakiherseyibenimlekirdi@gmail.com",
      subject: "Test Mail",
      text: "Bu bir test mailidir."
    });
    console.log("Mail gönderildi:", info.response);
  } catch (err) {
    console.error("Hata:", err);
  }
}

testMail();
