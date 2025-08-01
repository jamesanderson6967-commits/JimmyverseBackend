const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");
const app = express();
const PORT = process.env.PORT || 3000;

const ACCOUNT_SID = process.env.ACCOUNT_SID;
const AUTH_TOKEN = process.env.AUTH_TOKEN;
const TWILIO_NUMBER = process.env.TWILIO_NUMBER;
const TO_NUMBER = process.env.TO_NUMBER;

const client = require("twilio")(ACCOUNT_SID, AUTH_TOKEN);

app.use(bodyParser.json());

app.post("/notify-sale", async (req, res) => {
  const { customerEmail, productName } = req.body;

  const msg = `💸 New Sale!\nProduct: ${productName}\nCustomer: ${customerEmail}\nReply YES to approve.`;

  try {
    await client.messages.create({
      body: msg,
      from: TWILIO_NUMBER,
      to: TO_NUMBER,
    });

    res.send({ status: "Sent verification request to Boss." });
  } catch (err) {
    console.error("SMS Error:", err.message);
    res.status(500).send({ error: "SMS send failed" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Jimmyverse server live on port ${PORT}`);
});