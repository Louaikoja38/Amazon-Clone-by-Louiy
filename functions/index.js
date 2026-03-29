const { onRequest } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions/v2");
const logger = require("firebase-functions/logger");
const express = require("express");
const cors = require("cors");

const stripe = require("stripe")(
  process.env.STRIPE_SECRET_KEY ||
    "sk_test_51TFyIVFVRgcHtEVVsN4gLzY9tMhicMFMWZmaWsDVKc84PxH7HDipX5lznKFyqcEKdVZOqEgjuNIPpZPA6mQq9N0b006fg0OGFI",
);
setGlobalOptions({ maxInstances: 10 });
//app config
const app = express();
//middlewares
app.use(cors({ origin: true }));
app.use(express.json());
//api routes
app.get("/", (req, res) => res.status(200).send("Hello World من أمازون كلون!"));

app.post("/payments/create", async (req, res) => {
  try {
    const total = req.query.total;

    logger.info(`طلب دفع جديد لمبلغ: ${total}`);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: total, // المبلغ بالوحدات الصغرى (Cents)
      currency: "usd",
    });
    //ok created

    res.status(201).send({
      clientSecret: paymentIntent.client_secret, // تم تصحيح الـ Case لتتوافق مع الـ Frontend
    });
  } catch (error) {
    logger.error("خطأ أثناء إنشاء الـ Payment Intent:", error);
    res.status(500).send({ error: error.message });
  }
});

exports.api = onRequest(app);
