const nodemailer = require("nodemailer");

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "sow@gmail.com",
    pass: "MOT_DE_PASSE_APPLICATION"
  }
});

let mailOptions = {
  from: "sow@gmail.com",
  to: "dieng@yahoo.com",
  subject: "Sending Email using Node.js",
  text: "That was easy!"
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Erreur :", error);
  } else {
    console.log("Email envoyé :", info.response);
  }
});
