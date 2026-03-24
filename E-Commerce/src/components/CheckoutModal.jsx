import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import "../styles/CheckoutModal.css";

// Din publika nyckel — denna är OK att ha i frontend
const stripePromise = loadStripe("pk_test_51QoivAJ1qBGx74ywyH8pHM3XI4i6qAQdlqwzpi8gkyeZTC6ukWF8fKq3wTBChDHcI0XUUgDivAxKsEe71a1KjCOC00P7qOpJSL");

// ─── Inner form (behöver vara inuti <Elements>) ───────────────────────────────
function PaymentForm({ total, onSuccess, onClose }) {
  const stripe = useStripe();
  const elements = useElements();
  const [status, setStatus] = useState("idle"); // idle | processing | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setStatus("processing");
    setErrorMsg("");

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      setErrorMsg(error.message);
      setStatus("error");
    } else if (paymentIntent?.status === "succeeded") {
      setStatus("success");
      setTimeout(onSuccess, 2000);
    }
  };

  if (status === "success") {
    return (
      <div className="checkout-success">
        <div className="success-icon">✓</div>
        <h3>Betalning genomförd!</h3>
        <p>Tack för ditt köp. Du får en bekräftelse inom kort.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="payment-form">
      <div className="order-summary">
        <div className="summary-row">
          <span>Att betala</span>
          <span className="summary-total">{total} kr</span>
        </div>
        {total < 499 && (
          <div className="summary-row summary-shipping">
            <span>Frakt</span>
            <span>49 kr</span>
          </div>
        )}
        {total >= 499 && (
          <div className="summary-row summary-free">
            <span>Frakt</span>
            <span>Gratis ✓</span>
          </div>
        )}
      </div>

      <PaymentElement
        options={{
          layout: "tabs",
          paymentMethodOrder: ["card", "klarna", "paypal"],
        }}
      />

      {errorMsg && <p className="checkout-error">{errorMsg}</p>}

      <button
        type="submit"
        className="btn-pay"
        disabled={!stripe || status === "processing"}
      >
        {status === "processing" ? (
          <span className="btn-spinner" />
        ) : (
          `Betala ${total} kr`
        )}
      </button>

      <p className="checkout-secure">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
        </svg>
        Säker betalning via Stripe — dina kortuppgifter krypteras
      </p>
    </form>
  );
}

// ─── Outer modal (hämtar clientSecret från servern) ───────────────────────────
export default function CheckoutModal({ open, items, onClose, onSuccess }) {
  const [clientSecret, setClientSecret] = useState(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    if (!open || items.length === 0) return;

    setLoading(true);
    setFetchError("");
    setClientSecret(null);

    fetch("http://localhost:3001/api/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setClientSecret(data.clientSecret);
        setTotal(data.total);
      })
      .catch((err) => setFetchError(err.message))
      .finally(() => setLoading(false));
  }, [open, items]);

  if (!open) return null;

  return (
    <>
      <div className="checkout-overlay" onClick={onClose} />
      <div className="checkout-modal">
        {/* Header */}
        <div className="checkout-header">
          <h2 className="checkout-title">Kassa</h2>
          <button className="checkout-close" onClick={onClose} aria-label="Stäng">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="checkout-body">
          {loading && (
            <div className="checkout-loading">
              <div className="loading-spinner" />
              <p>Förbereder betalning…</p>
            </div>
          )}

          {fetchError && (
            <div className="checkout-fetch-error">
              <p>⚠️ {fetchError}</p>
              <p className="error-hint">Är servern igång? Kör <code>npm run dev</code> i <code>server/</code>-mappen.</p>
            </div>
          )}

          {clientSecret && !loading && (
            <Elements
              stripe={stripePromise}
              options={{
                clientSecret,
                appearance: {
                  theme: "stripe",
                  variables: {
                    colorPrimary: "#c4736a",
                    colorBackground: "#faf7f4",
                    colorText: "#2a2320",
                    colorDanger: "#9e4a3e",
                    fontFamily: '"DM Sans", sans-serif',
                    borderRadius: "4px",
                  },
                },
              }}
            >
              <PaymentForm
                total={total}
                onSuccess={() => {
                  onSuccess?.();
                  onClose();
                }}
                onClose={onClose}
              />
            </Elements>
          )}
        </div>
      </div>
    </>
  );
}
