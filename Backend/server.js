import express from "express";
import Stripe from "stripe";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Health check
app.get("/", (req, res) => res.json({ status: "ok" }));

// Skapa PaymentIntent
app.post("/api/create-payment-intent", async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "Inga varor skickades." });
    }

    // Räkna ut totalen på servern (aldrig i frontend)
    const total = items.reduce((sum, item) => {
      const price = parseInt(String(item.price).replace(/\D/g, "") || "0");
      return sum + price * (item.qty || 1);
    }, 0);

    if (total <= 0) {
      return res.status(400).json({ error: "Ogiltigt belopp." });
    }

    // Stripe räknar i minsta enhet (ören) → multiplicera med 100
    const paymentIntent = await stripe.paymentIntents.create({
      amount: total * 100,
      currency: "sek",
      automatic_payment_methods: { enabled: true },
      metadata: {
        items: JSON.stringify(
          items.map((i) => ({ id: i.id, name: i.name, qty: i.qty })),
        ),
      },
    });

    res.json({ clientSecret: paymentIntent.client_secret, total });
  } catch (err) {
    console.error("Stripe-fel:", err.message);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Server kör på http://localhost:${PORT}`);
});
