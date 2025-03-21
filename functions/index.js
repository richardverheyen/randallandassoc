const { onRequest } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions/v2");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");
const cors = require("cors");
const { google } = require("googleapis");

// Initialize admin app
admin.initializeApp();

// Optional: Set global options for all functions
setGlobalOptions({
  region: "us-central1",
  memory: "512MB",
});

async function getTransporter() {
  const oAuth2Client = new google.auth.OAuth2(
    process.env.CLIENT_ID,
    process.env.CLIENT_SECRET,
    process.env.REDIRECT_URI
  );
  oAuth2Client.setCredentials({ refresh_token: process.env.REFRESH_TOKEN });
  const accessToken = await oAuth2Client.getAccessToken();

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      user: "richard.verheyen@gmail.com",
      clientId: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      refreshToken: process.env.REFRESH_TOKEN,
      accessToken: accessToken,
    },
  });
  return transporter;
}

exports.contactUsFormFinal = onRequest(
  {
    cors: true, // Enable CORS
    memory: "512MB", // Optional: specify memory for this specific function
  },
  async (req, res) => {
    try {
      // Check if it's a POST request
      // if (req.method !== "POST") {
      //   return res.status(405).send("Method Not Allowed");
      // }

      const { name, email, areaOfEnquiry, message } = req.body;

      // Validate input
      if (!name || !email || !message) {
        return res.status(400).send("Missing required fields");
      }

      const transporter = await getTransporter();

      const mailOptions0 = {
        from: `RandallAndAssoc.com Contact Form <richard.verheyen@gmail.com>`,
        to: "richard.verheyen@gmail.com",
        subject: `RandallAndAssoc.com Contact Form: ${
          areaOfEnquiry || "No subject stated"
        }`,
        html: `
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Message:</p>
        <p>${message}</p>
      `,
      };

      const mailOptions1 = {
        from: `RandallAndAssoc.com Contact Form <richard.verheyen@gmail.com>`,
        to: "Jrandall@randallandassoc.com",
        subject: `RandallAndAssoc.com Contact Form: ${
          areaOfEnquiry || "No subject stated"
        }`,
        html: `
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Message:</p>
        <p>${message}</p>
      `,
      };

      const mailOptions2 = {
        from: `RandallAndAssoc.com Contact Form <richard.verheyen@gmail.com>`,
        to: "jr@rymlegal.com",
        subject: `RandallAndAssoc.com Contact Form: ${
          areaOfEnquiry || "No subject stated"
        }`,
        html: `
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Message:</p>
        <p>${message}</p>
      `,
      };

      // Send email
      await transporter.sendMail(mailOptions0);
      await transporter.sendMail(mailOptions1);
      let info = await transporter.sendMail(mailOptions2);

      // Send successful response
      return res.status(200).send({
        message: "Email sent successfully",
        info,
      });
    } catch (error) {
      console.error("Error in contactUsFormFinal:", error);
      return res.status(500).send({
        message: "Internal server error",
        error: error.toString(),
      });
    }
  }
);
