import { useState, useMemo } from "react";
import { ArrowLeft, CheckCircle2, LockKeyhole, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import api from "../services/api.js";

/* ---------- Razorpay script loader ---------- */
const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

/* ---------- PayPal client ID (from env) ---------- */
const PAYPAL_CLIENT_ID = import.meta.env.VITE_PAYPAL_CLIENT_ID;

export default function PaymentPage() {
  const [form, setForm] = useState({ name: "", email: "", amount: "" });
  const [method, setMethod] = useState("razorpay"); // "razorpay" | "paypal"
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });

  /* Currency depends on the selected method */
  const currency = method === "paypal" ? "USD" : "INR";
  const currencySymbol = method === "paypal" ? "$" : "₹";

  /* ---------- Razorpay flow ---------- */
  const startRazorpay = async (event) => {
    event.preventDefault();
    setStatus("");
    setBusy(true);
    try {
      const loaded = await loadRazorpay();
      if (!loaded)
        throw new Error(
          "Razorpay checkout could not be loaded. Please check your connection and try again."
        );

      const { data: order } = await api.post("/payment/create-order", {
        amount: Math.round(Number(form.amount) * 100),
        currency: "INR",
      });

      const checkout = new window.Razorpay({
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: "Digital Growth Partner",
        description: "Service payment",
        order_id: order.id,
        prefill: { name: form.name.trim(), email: form.email.trim() },
        theme: { color: "#ff6b1a" },
        handler: async (response) => {
          try {
            await api.post("/payment/verify-payment", {
              ...response,
              name: form.name.trim(),
              email: form.email.trim(),
              amount: Math.round(Number(form.amount) * 100),
            });
            setStatus("Payment verified successfully. Thank you!");
          } catch (error) {
            setStatus(
              error.response?.data?.error ||
                "Payment verification failed. Please contact our team."
            );
          } finally {
            setBusy(false);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });

      checkout.on("payment.failed", (response) => {
        setStatus(
          response.error?.description ||
            "Payment was not completed. Please try again."
        );
        setBusy(false);
      });

      checkout.open();
    } catch (error) {
      setStatus(
        error.response?.data?.error ||
          error.message ||
          "Unable to start checkout. Please try again."
      );
      setBusy(false);
    }
  };

  /* ---------- PayPal flow ---------- */
  const createPayPalOrder = async () => {
    setStatus("");
    const { data } = await api.post("/payment/paypal/create-order", {
      amount: Number(form.amount),
      currency: "USD",
      name: form.name.trim(),
      email: form.email.trim(),
    });
    if (!data?.id) {
      throw new Error("The server did not return a PayPal order ID.");
    }
    return data.id;
  };

  const capturePayPalOrder = async (orderID) => {
    setBusy(true);
    try {
      const { data } = await api.post("/payment/paypal/capture-order", {
        orderId: orderID,
      });
      if (!data?.success) {
        throw new Error(data?.error || "PayPal payment was not confirmed.");
      }
      setStatus("PayPal payment completed successfully. Thank you!");
    } catch (error) {
      setStatus(
        error.response?.data?.error ||
          "PayPal payment could not be captured. Please contact our team."
      );
    } finally {
      setBusy(false);
    }
  };

  /* ---------- Submit handler ---------- */
  const handleSubmit = (event) => {
    if (method === "razorpay") return startRazorpay(event);
    event.preventDefault(); // PayPal uses its own button
    if (!form.name.trim() || !form.email.trim() || !form.amount) {
      setStatus("Please fill in your name, email, and amount first.");
      return;
    }
    setStatus("Use the PayPal button below to complete your payment.");
  };

  /* PayPal is only ready once name/email/amount are filled */
  const paypalReady = useMemo(
    () =>
      form.name.trim() &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) &&
      Number.isFinite(Number(form.amount)) &&
      Number(form.amount) > 0,
    [form]
  );

  return (
    <main className="payment-page">
      <Navbar theme="light" />
      <div className="payment-wrap">
        <Link to="/pricing" className="payment-back">
          <ArrowLeft size={16} /> Back to pricing
        </Link>

        <section className="payment-card">
          <div className="payment-intro">
            <span className="payment-kicker">SECURE CHECKOUT</span>
            <h1>
              Let’s make
              <br />
              <em>great things</em> happen.
            </h1>
            <p>
              Complete your payment securely. Choose your preferred method —
              Razorpay (UPI, cards, netbanking) or PayPal (international).
            </p>
            <div className="payment-assurances">
              <span>
                <ShieldCheck size={17} /> Secure payment
              </span>
              <span>
                <CheckCircle2 size={17} /> Instant confirmation
              </span>
            </div>
          </div>

          <form className="payment-form" onSubmit={handleSubmit}>
            <div className="payment-form-heading">
              <LockKeyhole size={18} />
              <span>Payment details</span>
            </div>

            {/* Payment method selector */}
            <div className="payment-methods" role="radiogroup" aria-label="Payment method">
              <button
                type="button"
                className={`payment-method ${method === "razorpay" ? "active" : ""}`}
                onClick={() => setMethod("razorpay")}
                role="radio"
                aria-checked={method === "razorpay"}
              >
                <span className="method-logo razorpay-logo">R</span>
                <span>
                  <strong>Razorpay</strong>
                  <small>UPI · Cards · Netbanking (INR)</small>
                </span>
              </button>

              <button
                type="button"
                className={`payment-method ${method === "paypal" ? "active" : ""}`}
                onClick={() => setMethod("paypal")}
                role="radio"
                aria-checked={method === "paypal"}
              >
                <span className="method-logo paypal-logo">P</span>
                <span>
                  <strong>PayPal</strong>
                  <small>International payments (USD)</small>
                </span>
              </button>
            </div>

            <label>
              Your name
              <input
                name="name"
                value={form.name}
                onChange={update}
                autoComplete="name"
                required
                placeholder="Full name"
              />
            </label>

            <label>
              Email address
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
            </label>

            <label>
              Amount to pay <small>{currency}</small>
              <div className="payment-amount">
                <span>{currencySymbol}</span>
                <input
                  type="number"
                  name="amount"
                  value={form.amount}
                  onChange={update}
                  min="1"
                  step="0.01"
                  required
                  placeholder="0.00"
                />
              </div>
            </label>

            {status && (
              <p className="payment-status" role="status">
                {status}
              </p>
            )}

            {/* Razorpay submit button */}
            {method === "razorpay" && (
              <button type="submit" disabled={busy}>
                {busy ? (
                  "Opening secure checkout…"
                ) : (
                  <>
                    Continue to payment <span>→</span>
                  </>
                )}
              </button>
            )}

            {/* PayPal buttons */}
            {method === "paypal" && (
              <div className="paypal-wrap">
                {!paypalReady && (
                  <p className="payment-hint">
                    Enter your name, email, and amount above to enable PayPal.
                  </p>
                )}
                {paypalReady && !PAYPAL_CLIENT_ID && (
                  <p className="payment-hint" role="alert">
                    PayPal is not configured. Set VITE_PAYPAL_CLIENT_ID in the
                    frontend environment and rebuild the site.
                  </p>
                )}
                {paypalReady && PAYPAL_CLIENT_ID && (
                  <PayPalScriptProvider
                    options={{
                      clientId: PAYPAL_CLIENT_ID,
                      currency: "USD",
                      intent: "capture",
                    }}
                  >
                    <PayPalButtons
                      style={{ layout: "vertical", color: "gold", shape: "rect" }}
                      disabled={busy}
                      createOrder={createPayPalOrder}
                      onApprove={async (data) => {
                        await capturePayPalOrder(data.orderID);
                      }}
                      onError={(err) => {
                        setStatus(
                          err?.message ||
                            "PayPal checkout failed. Please try again."
                        );
                        setBusy(false);
                      }}
                      onCancel={() => {
                        setStatus("PayPal payment was cancelled.");
                        setBusy(false);
                      }}
                    />
                  </PayPalScriptProvider>
                )}
              </div>
            )}

            <p className="payment-terms">
              By continuing, you agree to our{" "}
              <Link to="/contact-us">payment terms</Link>. Your payment details
              are handled securely by Razorpay or PayPal.
            </p>
          </form>
        </section>

        <p className="payment-footnote">
          Need help with your payment?{" "}
          <Link to="/contact-us">Contact our team</Link>
        </p>
      </div>

      <style>{`
        .payment-page{min-height:100vh;background:#f7f7f5;color:#20201f;font-family:Poppins,sans-serif}
        .payment-wrap{width:min(1120px,calc(100% - 40px));margin:0 auto;padding:125px 0 70px}
        .payment-back{display:inline-flex;align-items:center;gap:8px;color:#5c5b59;text-decoration:none;font-size:13px;margin-bottom:24px}
        .payment-card{display:grid;grid-template-columns:1fr .8fr;overflow:hidden;border:1px solid #e7e5e1;border-radius:24px;background:#fff;box-shadow:0 24px 70px #2720160d}
        .payment-intro{padding:clamp(34px,6vw,76px);background:radial-gradient(ellipse at 10% 90%,#ffe8d4,transparent 45%),#fff9f3;display:flex;flex-direction:column;justify-content:center}
        .payment-kicker{color:#e85d0c;font-size:11px;font-weight:700;letter-spacing:.18em}
        .payment-intro h1{font-size:clamp(40px,5vw,64px);line-height:1.05;letter-spacing:-.055em;margin:20px 0}
        .payment-intro h1 em{font-family:Georgia,serif;color:#f26722;font-weight:400}
        .payment-intro>p{max-width:390px;color:#6a6864;font-size:14px;line-height:1.8}
        .payment-assurances{display:flex;flex-wrap:wrap;gap:20px;margin-top:34px;color:#52504b;font-size:12px}
        .payment-assurances span,.payment-form-heading{display:flex;align-items:center;gap:8px}
        .payment-assurances svg{color:#e96620}
        .payment-form{padding:clamp(30px,5vw,60px);display:flex;flex-direction:column;gap:18px}
        .payment-form-heading{font-weight:600;margin-bottom:8px}
        .payment-form-heading svg{color:#f26722}
        .payment-form label{font-size:12px;font-weight:600;color:#464440;display:flex;flex-direction:column;gap:8px}
        .payment-form label small{float:right}
        .payment-form input{width:100%;height:48px;border:1px solid #e4e2dd;border-radius:10px;padding:0 14px;background:#fff;font:400 14px Poppins,sans-serif;outline:none}
        .payment-form input:focus{border-color:#f26722;box-shadow:0 0 0 3px #f2672217}
        .payment-amount{position:relative}
        .payment-amount span{position:absolute;left:14px;top:12px;color:#777}
        .payment-amount input{padding-left:34px}
        .payment-form button[type="submit"]{height:52px;border:0;border-radius:10px;background:#f26722;color:white;font:600 13px Poppins,sans-serif;cursor:pointer;transition:background .2s,transform .2s}
        .payment-form button[type="submit"]:hover{background:#d95110;transform:translateY(-1px)}
        .payment-form button[type="submit"]:disabled{opacity:.7;cursor:wait}
        .payment-form button[type="submit"] span{margin-left:7px;font-size:18px}
        .payment-terms,.payment-status{font-size:11px;line-height:1.7;color:#77736e;margin:0}
        .payment-terms a,.payment-footnote a{color:#e85d0c}
        .payment-status{padding:10px 12px;border-radius:8px;background:#fff4eb;color:#a44112}
        .payment-hint{font-size:11px;color:#77736e;margin:0 0 8px}
        .payment-footnote{text-align:center;color:#777;font-size:12px;margin:24px 0 0}

        /* Payment method selector */
        .payment-methods{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:4px}
        .payment-method{display:flex;align-items:center;gap:10px;text-align:left;padding:10px 12px;border:1.5px solid #e4e2dd;border-radius:10px;background:#fff;cursor:pointer;transition:border-color .2s,background .2s}
        .payment-method:hover{border-color:#f2b28f}
        .payment-method.active{border-color:#f26722;background:#fff8f3;box-shadow:0 0 0 3px #f2672217}
        .payment-method strong{display:block;font-size:12px;font-weight:600;color:#2a2927}
        .payment-method small{display:block;font-size:10px;color:#88857f;margin-top:2px}
        .method-logo{display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:7px;color:#fff;font-weight:700;font-size:13px;flex-shrink:0}
        .razorpay-logo{background:#528ff0}
        .paypal-logo{background:#003087}
        .paypal-wrap{margin-top:2px;min-height:48px}

        @media(max-width:760px){
          .payment-wrap{padding-top:105px}
          .payment-card{grid-template-columns:1fr}
          .payment-intro{padding:34px 28px}
          .payment-intro h1{font-size:46px;margin:14px 0}
          .payment-assurances{margin-top:20px}
          .payment-form{padding:30px 26px}
          .payment-methods{grid-template-columns:1fr}
        }
      `}</style>
      <Footer />
    </main>
  );
}
