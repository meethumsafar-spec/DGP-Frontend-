import { useState } from "react";
import { ArrowLeft, CheckCircle2, LockKeyhole, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import useCheckout from "../hooks/useCheckout.js";

/* Previous provider-specific mapping kept commented for reference.
const PLANS = {
  seo: { name: "SEO", price: "₹9,999", cadence: "month", provider: "razorpay" },
  email_marketing: { name: "Email Marketing", price: "₹8,999", cadence: "month", provider: "razorpay" },
  starter_growth: { name: "Starter Growth", price: "$299", cadence: "month", provider: "paypal" },
  business_growth: { name: "Business Growth", price: "$499", cadence: "month", provider: "paypal" },
  business_scale: { name: "Business Scale", price: "$899", cadence: "month", provider: "paypal" },
};
*/

// Listed prices remain in their source currencies; the backend converts them for checkout.
const PLANS = {
  seo: { name: "SEO", price: "9,999", baseCurrency: "INR" },
  email_marketing: { name: "Email Marketing", price: "8,999", baseCurrency: "INR" },
  starter_growth: { name: "Starter Growth", price: "299", baseCurrency: "USD" },
  business_growth: { name: "Business Growth", price: "499", baseCurrency: "USD" },
  business_scale: { name: "Business Scale", price: "899", baseCurrency: "USD" },
};

export default function PlanPaymentComponent() {
  const { pay, status, busy, checkoutPhase, planKey } = useCheckout();
  const [form, setForm] = useState({ name: "", email: "" });
  const [activeProvider, setActiveProvider] = useState("");
  const plan = PLANS[planKey];

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const beginCheckout = (provider, event) => {
    if (!plan || !event.currentTarget.form?.reportValidity()) return;
    setActiveProvider(provider);
    pay(provider, { planKey, name: form.name.trim(), email: form.email.trim() });
  };

  return (
    <section className="payment-page">
      <div className="payment-wrap">
        <Link to="/pricing" className="payment-back"><ArrowLeft size={16} /> Back to pricing</Link>
        <section className="payment-card">
          <div className="payment-intro">
            <span className="payment-kicker">SECURE CHECKOUT</span>
            <h1>Let’s make<br /><em>great things</em> happen.</h1>
            <p>{plan ? `You selected ${plan.name}. ` : "Choose a plan from pricing to continue. "}Choose Razorpay for INR or PayPal for USD; the listed price converts automatically.</p>
            <div className="payment-assurances">
              <span><ShieldCheck size={17} /> Secure payment</span>
              <span><CheckCircle2 size={17} /> Provider verified</span>
            </div>
          </div>
          <form className="payment-form" onSubmit={(event) => event.preventDefault()}>
            <div className="payment-form-heading"><LockKeyhole size={18} /><span>Payment details</span></div>
            <>
                {plan ? <div className="selected-plan"><strong>{plan.name}</strong><span>{plan.baseCurrency} {plan.price} · one-time base price</span><small>Final checkout currency depends on the selected provider.</small></div> : <p className="payment-status">No plan selected. Return to pricing and choose a plan.</p>}
                <label>Your name<input name="name" value={form.name} onChange={update} autoComplete="name" required placeholder="Full name" /></label>
                <label>Email address<input type="email" name="email" value={form.email} onChange={update} autoComplete="email" required placeholder="you@example.com" /></label>
                {plan && <small className="provider-availability">This payment is charged once and will not renew automatically.</small>}
                {status && <p className="payment-status" role="status">{status}</p>}
                <div className="payment-provider-actions">
                  {/* Previous restriction retained as a comment; both provider buttons now accept every plan. */}
                  <button type="button" disabled={busy || !plan} onClick={(event) => beginCheckout("paypal", event)}>
                    {busy && activeProvider === "paypal" ? "Opening PayPal in USD..." : "Continue with PayPal (USD)"}
                  </button>
                  <button type="button" disabled={busy || !plan} onClick={(event) => beginCheckout("razorpay", event)}>
                    {busy && activeProvider === "razorpay" ? checkoutPhase === "provider" ? "Complete payment in Razorpay..." : checkoutPhase === "verifying" ? "Verifying payment..." : "Opening Razorpay in INR..." : "Continue with Razorpay (INR)"}
                  </button>
                </div>
                {plan && <small className="provider-availability">Razorpay displays the converted INR total. PayPal displays the converted USD total.</small>}
            </>
            <p className="payment-terms">By continuing, you agree to our <Link to="/contact-us">payment terms</Link>. Payment details are handled securely by the provider.</p>
          </form>
        </section>
        <p className="payment-footnote">Need help with your payment? <Link to="/contact-us">Contact our team</Link></p>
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
        .payment-assurances svg,.payment-form-heading svg{color:#e96620}
        .payment-form{padding:clamp(30px,5vw,60px);display:flex;flex-direction:column;gap:18px}
        .payment-form-heading{font-weight:600;margin-bottom:8px}
        .payment-form label{font-size:12px;font-weight:600;color:#464440;display:flex;flex-direction:column;gap:8px}
        .payment-form input:not([type=checkbox]){width:100%;height:48px;border:1px solid #e4e2dd;border-radius:10px;padding:0 14px;background:#fff;font:400 14px Poppins,sans-serif;outline:none}
        .payment-form input:focus{border-color:#f26722;box-shadow:0 0 0 3px #f2672217}
        .selected-plan{display:flex;flex-direction:column;gap:5px;padding:16px;border:1px solid #f2c5a9;border-radius:10px;background:#fff8f3}
        .selected-plan strong{font-size:16px}.selected-plan span{font-size:14px}.selected-plan small{font-size:11px;color:#777}
        .payment-form button{min-height:52px;border:0;border-radius:10px;background:#f26722;color:white;font:600 13px Poppins,sans-serif;cursor:pointer}
        .payment-form button:disabled{opacity:.7;cursor:default}
        .payment-provider-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px}
        .payment-form .provider-availability{font-size:11px;line-height:1.5;color:#77736e;margin-top:-10px}
        .payment-terms,.payment-status{font-size:11px;line-height:1.7;color:#77736e;margin:0}
        .payment-status{padding:10px 12px;border-radius:8px;background:#fff4eb;color:#a44112}
        .payment-terms a,.payment-footnote a{color:#e85d0c}
        .payment-footnote{text-align:center;color:#777;font-size:12px;margin:24px 0 0}
        @media(max-width:760px){.payment-wrap{padding-top:105px}.payment-card{grid-template-columns:1fr}.payment-intro{padding:34px 28px}.payment-intro h1{font-size:46px;margin:14px 0}.payment-form{padding:30px 26px}.payment-provider-actions{grid-template-columns:1fr}}
      `}</style>
    </section>
  );
}
