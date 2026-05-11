require("dotenv").config();

const { onRequest } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions/v2"); // ✅ FIXED
const express = require("express");
const cors = require("cors");

// ✅ Stripe
const stripe = require("stripe")(process.env.STRIPE_KEY);

// ✅ App
const app = express();
setGlobalOptions({ maxInstances: 10 });

// ✅ CORS
app.use(
  cors({
    origin: ["http://localhost:5173"],
  }),
);

// ✅ Middleware
app.use(express.json());

// ✅ Test route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Success!" });
});

// ✅ Payment route
app.post("/payment/create", async (req, res) => {
  try {
    const total = parseInt(req.query.total);

    if (!process.env.STRIPE_KEY) {
      throw new Error("Stripe key missing");
    }

    if (total > 0) {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: total,
        currency: "usd",
      });

      res.status(200).json({
        clientSecret: paymentIntent.client_secret,
      });
    } else {
      res.status(400).json({ message: "Total must be > 0" });
    }
  } catch (err) {
    console.error("🔥 ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Export ONLY ONCE
exports.api = onRequest(app);
