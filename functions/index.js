const { onRequest } = require("firebase-functions/v2/https"); // استخدام v2 للـ HTTPS
const { setGlobalOptions } = require("firebase-functions/v2"); // استخدام v2 للإعدادات
const logger = require("firebase-functions/logger");
const express = require("express");
const cors = require("cors");
const stripe = require("stripe");
const { ClientInfo } = require("firebase-functions/v1/testLab");

// إعدادات عالمية (مثل تحديد الماكس انستانس)
setGlobalOptions({ maxInstances: 10 });

// App config
const app = express();

//Example endpoint
//http://127.0.0.1:5001/clone-by-louiy/us-central1/api

// middlewares
app.use(cors({ origin: true }));
app.use(express.json());

// API Routes
app.get("/", (req, res) => res.status(200).send("Hello World من أمازون كلون!"));

app.post("/payments/create", async (req, res) => {
  const total = req.query.total;
  const paymentIntent = await stripe.paymentIntent.create({
    amount: total,
    currency: "usd",
  });
  //ok created
  res.status(201).send({
    ClientSecret: paymentIntent.client_secret,
  });
});

// التصدير باستخدام الإصدار الحديث v2
exports.api = onRequest(app);
