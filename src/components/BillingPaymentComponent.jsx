import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, LockKeyhole, ShieldCheck } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api.js';

const PLANS = {
  seo: { name: 'SEO', baseAmount: 999900, baseCurrency: 'INR' },
  email_marketing: { name: 'Email Marketing', baseAmount: 899900, baseCurrency: 'INR' },
  starter_growth: { name: 'Starter Growth', baseAmount: 29900, baseCurrency: 'USD' },
  business_growth: { name: 'Business Growth', baseAmount: 49900, baseCurrency: 'USD' },
  business_scale: { name: 'Business Scale', baseAmount: 89900, baseCurrency: 'USD' },
};

const money = (amount, currency) => new Intl.NumberFormat(undefined, {
  style: 'currency', currency, maximumFractionDigits: 2,
}).format(amount / 100);

const post = async (path, body) => (await api.post(`/payment/${path}`, body)).data;
const loadRazorpay = () => new Promise((resolve, reject) => {
  if (window.Razorpay) return resolve();
  const script = document.createElement('script');
  script.src = 'https://checkout.razorpay.com/v1/checkout.js';
  script.onload = resolve;
  script.onerror = () => { script.remove(); reject(new Error('Razorpay Checkout could not load. Check your connection.')); };
  document.body.appendChild(script);
});

export default function BillingPaymentComponent() {
  const [params, setParams] = useSearchParams();
  const [form, setForm] = useState({ name: '', email: '' });
  const [provider, setProvider] = useState('paypal');
  const [billingType, setBillingType] = useState(() => (
    params.get('billing') === 'subscription' ? 'subscription' : params.has('paypal') ? 'once' : 'subscription'
  ));
  const [quote, setQuote] = useState(null);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [manageToken, setManageToken] = useState('');
  const [managed, setManaged] = useState(null);
  const [summaryUpdatedAt, setSummaryUpdatedAt] = useState(() => new Date());
  const planKey = params.get('plan');
  const plan = PLANS[planKey];

  useEffect(() => {
    setSummaryUpdatedAt(new Date());
  }, [form.name, form.email, planKey, billingType, provider, quote?.amount, quote?.currency]);

  useEffect(() => {
    let live = true;
    setQuote(null);
    if (!plan || !provider) return () => { live = false; };
    post('quote', { planKey, provider })
      .then((data) => { if (live) setQuote(data); })
      .catch((error) => { if (live) setStatus(error.response?.data?.error || error.message); });
    return () => { live = false; };
  }, [planKey, provider]);

  useEffect(() => {
    const hashToken = new URLSearchParams(window.location.hash.slice(1)).get('manage');
    if (hashToken) {
      setManageToken(hashToken);
      window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}`);
      post('subscriptions/manage', { token: hashToken })
        .then(setManaged)
        .catch((error) => setStatus(error.response?.data?.error || 'Subscription details could not be loaded.'));
      return;
    }

    const paypalResult = params.get('paypal');
    if (!paypalResult) return;
    let live = true;
    const subscriptionReturn = params.get('billing') === 'subscription';
    if (paypalResult === 'cancel') {
      setStatus(subscriptionReturn
        ? 'Subscription approval was cancelled. No subscription was activated.'
        : 'Checkout was cancelled. You have not been charged.');
      setParams(planKey ? { plan: planKey } : {}, { replace: true });
      return;
    }
    setBusy(true);
    const task = subscriptionReturn
      ? post('subscriptions/paypal/confirm', { state: params.get('state') })
      : post('paypal/capture', { orderId: params.get('token') });
    task.then((result) => {
      if (live) setStatus(result.state === 'paid'
        ? subscriptionReturn ? 'Subscription is active. Confirmation has been sent to your email.' : 'Payment successful. Your invoice will arrive by email.'
        : 'Your payment is being confirmed. Please do not pay again; we will email you.');
    }).catch((error) => {
      if (live) setStatus(error.response?.data?.error || error.message || 'Payment confirmation failed.');
    }).finally(() => {
      if (live) {
        setBusy(false);
        setParams(planKey ? { plan: planKey } : {}, { replace: true });
      }
    });
    return () => { live = false; };
  }, []);

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const selectBilling = (value) => { setBillingType(value); setStatus(''); };
  const consented = billingType === 'subscription';
  const providerName = provider === 'paypal' ? 'PayPal' : provider === 'razorpay' ? 'Razorpay' : '';
  const billingLabel = billingType === 'subscription' ? 'monthly subscription' : 'one-time payment';

  const beginCheckout = async (event, chosenProvider = provider) => {
    event.preventDefault();
    const formElement = event.currentTarget.form || event.currentTarget;
    if (!plan || !chosenProvider || !billingType || !formElement.reportValidity()) return;
    setBusy(true);
    setStatus('');
    try {
      const selectedQuote = chosenProvider === provider && quote
        ? quote
        : await post('quote', { planKey, provider: chosenProvider });
      setProvider(chosenProvider);
      setQuote(selectedQuote);
      if (billingType === 'subscription' && chosenProvider !== provider) {
        setBillingType('once');
        setBusy(false);
        setStatus(`The ${money(selectedQuote.amount, selectedQuote.currency)} monthly quote is ready. Check Monthly autopay again to authorize this amount.`);
        return;
      }
      if (billingType === 'subscription' && (!consented || !selectedQuote.subscriptionEnabled)) {
        setBusy(false);
        setStatus(!consented ? 'Authorize monthly autopay before continuing.' : 'Monthly autopay is not enabled for this provider yet.');
        return;
      }
      const details = {
        planKey, provider: chosenProvider, name: form.name.trim(), email: form.email.trim(), quoteToken: selectedQuote.quoteToken,
        requestId: crypto.randomUUID(),
      };
      if (billingType === 'subscription') {
        const created = await post('subscriptions/start', { ...details, autopayConsent: consented });
        if (chosenProvider === 'paypal') {
          window.location.assign(created.approvalUrl);
          return;
        }
        await loadRazorpay();
        const checkout = new window.Razorpay({
          key: created.key,
          subscription_id: created.subscriptionId,
          name: 'Digital Growth Partner',
          description: `${plan.name} monthly subscription`,
          prefill: { name: details.name, email: details.email },
          handler: async (response) => {
            setStatus('Verifying subscription approval…');
            try {
              const result = await post('subscriptions/razorpay/verify', response);
              setStatus(result.state === 'paid'
                ? 'Subscription is active. Confirmation has been sent to your email.'
                : 'Autopay approval is being confirmed. We will email you when it is active.');
            } catch (error) {
              setStatus(error.response?.data?.error || 'Subscription approval could not be verified.');
            } finally {
              setBusy(false);
            }
          },
          modal: { ondismiss: () => { setBusy(false); setStatus('Subscription approval was closed. No subscription was activated.'); } },
        });
        checkout.on('payment.failed', (response) => {
          setBusy(false);
          setStatus(response.error?.description || 'Razorpay could not authorize this subscription.');
        });
        checkout.open();
        return;
      }

      if (chosenProvider === 'paypal') {
        const created = await post('paypal/start', details);
        window.location.assign(created.approvalUrl);
        return;
      }
      await loadRazorpay();
      const order = await post('razorpay/start', details);
      const checkout = new window.Razorpay({
        key: order.key, order_id: order.orderId, amount: order.amount, currency: order.currency,
        name: 'Digital Growth Partner', prefill: { name: details.name, email: details.email },
        handler: async (response) => {
          setStatus('Verifying payment…');
          try {
            const result = await post('razorpay/verify', response);
            setStatus(result.state === 'paid'
              ? 'Payment successful. Your invoice will arrive by email.'
              : 'Your payment is being confirmed. Please do not pay again; we will email you.');
          } catch (error) {
            setStatus(error.response?.data?.error || 'Payment verification failed.');
          } finally {
            setBusy(false);
          }
        },
        modal: { ondismiss: () => { setBusy(false); } },
      });
      checkout.on('payment.failed', (response) => {
        setBusy(false);
        setStatus(response.error?.description || 'Razorpay could not complete the payment.');
      });
      checkout.open();
    } catch (error) {
      setBusy(false);
      setStatus(error.response?.data?.error || error.message || 'Something went wrong.');
    }
  };

  const cancelSubscription = async () => {
    setBusy(true);
    try {
      const result = await post('subscriptions/cancel', { token: manageToken });
      setManaged((current) => current ? { ...current, status: result.state, canCancel: false } : current);
      setStatus(result.state === 'cancel_scheduled'
        ? 'Cancellation is scheduled for the end of your current billing cycle.'
        : 'Subscription cancelled. No future payments will be taken.');
    } catch (error) {
      setStatus(error.response?.data?.error || 'Cancellation could not be completed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="billing-page">
      <div className="billing-wrap">
        <Link to="/pricing" className="billing-back"><ArrowLeft size={16} /> Back to pricing</Link>
        <section className="billing-card">
          <div className="billing-intro">
            <span className="billing-kicker">SECURE CHECKOUT</span>
            <h1>Let’s make<br /><em>great things</em> happen.</h1>
            <p>{plan ? `You selected ${plan.name}. ${providerName ? `Complete your ${billingLabel} securely with ${providerName}.` : 'Choose how you would like to pay and continue securely.'}` : 'Choose a plan from pricing to continue.'}</p>
            <div className="billing-invoice">
              <div className="billing-invoice-heading">
                <div>
                  <span>CHECKOUT PREVIEW</span>
                  <strong>{plan ? plan.name : 'No plan selected'}</strong>
                </div>
                <span className="billing-invoice-badge">Not paid</span>
              </div>
              <div className="billing-invoice-divider" />
              <dl className="billing-invoice-details">
                <div><dt>Customer</dt><dd>{form.name.trim() || 'Name not entered'}</dd></div>
                <div><dt>Email</dt><dd>{form.email.trim() || 'Email not entered'}</dd></div>
                <div><dt>Payment</dt><dd>{billingType === 'subscription' ? 'Monthly autopay' : 'One-time payment'}</dd></div>
                <div><dt>Provider</dt><dd>{providerName || 'Choose a provider'}</dd></div>
              </dl>
              <div className="billing-invoice-total">
                <span>{billingType === 'subscription' ? 'Due monthly' : 'Amount due'}</span>
                <strong>{quote ? money(quote.amount, quote.currency) : 'Getting quote…'}</strong>
              </div>
              <p className="billing-invoice-updated">Summary updated {summaryUpdatedAt.toLocaleString()}</p>
            </div>
            <p className="billing-invoice-note">This is a preview. Your payment is complete only after the provider confirms it.</p>
            <div className="billing-assurances"><span><ShieldCheck size={17} /> Secure payment</span><span><CheckCircle2 size={17} /> Provider verified</span></div>
          </div>
          <form className="billing-form" onSubmit={beginCheckout}>
            <div className="billing-form-heading"><LockKeyhole size={18} /><span>Secure payment</span></div>
            {plan ? <div className="billing-selected-plan">
              <strong>{plan.name}</strong>
              <span>{quote ? `${money(quote.amount, quote.currency)} · ${billingType === 'subscription' ? 'monthly' : 'one-time'}` : `Listed price: ${money(plan.baseAmount, plan.baseCurrency)} / month`}</span>
              <small>{providerName ? `${providerName} · ${quote?.currency || (provider === 'paypal' ? 'USD' : 'INR')}` : `Choose a provider · listed in ${plan.baseCurrency}`}</small>
              {quote && quote.currency !== plan.baseCurrency && <small>Converted from {money(plan.baseAmount, plan.baseCurrency)}. Rate date: {quote.rateDate || 'same currency'}.</small>}
              {quote && billingType === 'subscription' && <small>This amount is fixed for this subscription. Future checkouts may have a different converted price.</small>}
            </div> : <p className="billing-status">No plan selected. Return to pricing and choose a plan.</p>}

            <label className="billing-autopay-toggle">
              <input
                type="checkbox"
                checked={billingType === 'subscription'}
                onChange={(event) => selectBilling(event.target.checked ? 'subscription' : 'once')}
              />
              <span>
                <strong>Monthly autopay</strong>
                <small>{billingType === 'subscription'
                  ? `Checked: ${quote ? money(quote.amount, quote.currency) : 'the displayed amount'} renews monthly until you cancel.`
                  : 'Unchecked: you will pay once and will not be charged again.'}</small>
              </span>
            </label>

            <label>Your name<input name="name" value={form.name} onChange={update} autoComplete="name" required placeholder="Full name" /></label>
            <label>Email address<input type="email" name="email" value={form.email} onChange={update} autoComplete="email" required placeholder="you@example.com" /></label>
            {status && <p className="billing-status" role="status">{status}</p>}
            {/* Preserved previous single-provider submit control for reference.
            <button className="billing-submit billing-submit-preserved" type="button" style={{ display: 'none' }} disabled={busy || !plan || !provider || !billingType || !quote || (billingType === 'subscription' && (!consented || !quote.subscriptionEnabled))}>
              {busy ? 'Connecting securely…' : billingType === 'subscription' ? `Authorize monthly autopay with ${provider === 'paypal' ? 'PayPal' : 'Razorpay'}` : `Pay once with ${provider === 'paypal' ? 'PayPal' : 'Razorpay'}`}
            </button>
            */}
            <div className="billing-provider-actions">
              <button className="billing-submit" type="button" disabled={busy || !plan || (billingType === 'subscription' && !consented && provider === 'paypal')} onClick={(event) => beginCheckout(event, 'paypal')}>
                {busy ? 'Connecting securely…' : billingType === 'subscription' ? 'Authorize with PayPal' : 'Continue with PayPal'}
              </button>
              <button className="billing-submit billing-submit-secondary" type="button" disabled={busy || !plan || (billingType === 'subscription' && !consented && provider === 'razorpay')} onClick={(event) => beginCheckout(event, 'razorpay')}>
                {busy ? 'Connecting securely…' : billingType === 'subscription' ? 'Authorize with Razorpay' : 'Continue with Razorpay'}
              </button>
            </div>
            {billingType === 'subscription' && quote && !quote.subscriptionEnabled && <small className="billing-note">Monthly autopay is not enabled for this provider yet. One time payment is still available.</small>}
            <p className="billing-terms">By continuing, you agree to our <Link to="/contact-us">payment terms</Link>. Payment details are handled securely by the provider.</p>
          </form>
        </section>

        {managed && <section className="billing-manage">
          <h2>Manage your subscription</h2>
          <p>{managed.planName} · {money(managed.amount, managed.currency)} / month · {managed.provider}</p>
          <p>Status: {managed.providerStatus || managed.status}</p>
          {managed.canCancel && <button type="button" disabled={busy} onClick={cancelSubscription}>Cancel monthly autopay</button>}
        </section>}
        <p className="billing-footnote">Need help with your payment? <Link to="/contact-us">Contact our team</Link></p>
      </div>
      <style>{`
        .billing-page{min-height:100vh;background:#f7f7f5;color:#20201f;font-family:Poppins,sans-serif}.billing-wrap{width:min(1120px,calc(100% - 40px));margin:0 auto;padding:125px 0 70px}.billing-back{display:inline-flex;align-items:center;gap:8px;color:#5c5b59;text-decoration:none;font-size:13px;margin-bottom:24px}.billing-card{display:grid;grid-template-columns:1.2fr .96fr;overflow:hidden;border:1px solid #e7e5e1;border-radius:24px;background:#fff;box-shadow:0 24px 70px #2720160d}.billing-intro{padding:clamp(34px,6vw,76px);background:radial-gradient(ellipse at 10% 90%,#ffe8d4,transparent 45%),#fff9f3;display:flex;flex-direction:column;justify-content:center}.billing-kicker{color:#e85d0c;font-size:11px;font-weight:700;letter-spacing:.18em}.billing-intro h1{font-size:clamp(40px,5vw,64px);line-height:1.05;letter-spacing:-.055em;margin:20px 0}.billing-intro h1 em{font-family:Georgia,serif;color:#f26722;font-weight:400}.billing-intro>p{max-width:390px;color:#6a6864;font-size:14px;line-height:1.8}.billing-assurances{display:flex;flex-wrap:wrap;gap:20px;margin-top:34px;color:#52504b;font-size:12px}.billing-assurances span{display:flex;align-items:center;gap:8px}.billing-assurances svg{color:#e96620}.billing-form{padding:clamp(32px,4.5vw,60px);display:flex;flex-direction:column;gap:17px}.billing-form-heading{display:none}.billing-selected-plan{display:flex;flex-direction:column;gap:5px;padding:16px;border:1px solid #f2c5a9;border-radius:12px;background:#fff8f3}.billing-selected-plan strong{font-size:15px}.billing-selected-plan span{font-size:14px;color:#272522}.billing-selected-plan small,.billing-note{font-size:11px;line-height:1.5;color:#716d67}.billing-form>label:not(.billing-consent){font-size:12px;font-weight:600;color:#464440;display:flex;flex-direction:column;gap:7px}.billing-form input:not([type=radio]):not([type=checkbox]){width:100%;height:46px;border:1px solid #e4e2dd;border-radius:10px;padding:0 13px;background:#fff;font:400 14px Poppins,sans-serif}.billing-consent{display:flex;align-items:flex-start;gap:8px;font-size:11px;line-height:1.5}.billing-consent input{accent-color:#ed6825;margin-top:2px}.billing-cycle-switch{font-size:11px;color:#77736e;margin:-6px 0 0}.billing-cycle-switch button{border:0;padding:0;background:transparent;color:#e85d0c;text-decoration:underline;font:600 11px Poppins,sans-serif;cursor:pointer}.billing-provider-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px}.billing-submit,.billing-manage button{min-height:52px;border:0;border-radius:10px;background:#f26722;color:#fff;font:600 12px Poppins,sans-serif;cursor:pointer;transition:background .2s ease,transform .2s ease}.billing-submit-secondary{background:#f58d65}.billing-submit:hover:not(:disabled),.billing-manage button:hover:not(:disabled){background:#e85d0c;transform:translateY(-1px)}.billing-submit:disabled,.billing-manage button:disabled{opacity:.6;cursor:default}.billing-status{font-size:11px;line-height:1.6;color:#994316;background:#fff4eb;padding:10px;border-radius:8px;margin:0}.billing-terms,.billing-note{font-size:10px;line-height:1.6;color:#77736e;margin:0}.billing-manage{margin-top:22px;padding:22px;background:#fff;border:1px solid #e7e5e1;border-radius:14px}.billing-manage h2{margin:0 0 8px;font-size:18px}.billing-manage p{font-size:13px}.billing-manage button{padding:0 16px}.billing-footnote{text-align:center;color:#777;font-size:12px;margin:24px 0 0}.billing-footnote a{color:#e85d0c}@media(max-width:760px){.billing-wrap{padding-top:105px}.billing-card{grid-template-columns:1fr}.billing-intro{padding:34px 28px}.billing-form{padding:26px}.billing-provider-actions{grid-template-columns:1fr}.billing-selected-plan{padding:14px}}
        .billing-form>.billing-autopay-toggle{flex-direction:row;align-items:flex-start;gap:10px;padding:10px 12px;border:1px solid #e8e5e0;border-radius:10px;cursor:pointer}.billing-autopay-toggle input{width:17px;height:17px;flex:0 0 17px;margin:1px 0 0;accent-color:#ed6825}.billing-autopay-toggle span{display:grid;gap:2px}.billing-autopay-toggle strong{font-size:12px}.billing-autopay-toggle small{font-size:10px;line-height:1.5;color:#716d67}
        .billing-terms a{color:#e85d0c;text-decoration:none}.billing-terms a:hover{text-decoration:underline}
        .billing-intro>h1,.billing-intro>p:not(.billing-invoice-note){display:none}.billing-assurances{margin-top:20px}.billing-invoice{width:100%;padding:20px;border:1px solid #f2c5a9;border-radius:14px;background:#fffdfb;box-shadow:0 10px 28px #2720160a}.billing-invoice-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.billing-invoice-heading>div{display:grid;gap:5px}.billing-invoice-heading>div>span{font-size:9px;font-weight:700;letter-spacing:.15em;color:#e85d0c}.billing-invoice-heading strong{font-size:17px}.billing-invoice-badge{border-radius:999px;padding:5px 9px;background:#fff2e9;color:#a94b1c;font-size:10px;font-weight:700;white-space:nowrap}.billing-invoice-divider{height:1px;background:#eee5de;margin:15px 0}.billing-invoice-details{display:grid;gap:12px;margin:0}.billing-invoice-details>div{display:flex;justify-content:space-between;align-items:flex-start;gap:18px}.billing-invoice-details dt{font-size:11px;color:#77736e;flex:0 0 72px}.billing-invoice-details dd{margin:0;text-align:right;font-size:11px;font-weight:600;overflow-wrap:anywhere}.billing-invoice-total{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px;padding-top:14px;border-top:1px dashed #e5d8ce}.billing-invoice-total span{font-size:12px;color:#5e5954}.billing-invoice-total strong{font-size:19px;color:#272522}.billing-invoice-updated{margin:12px 0 0!important;text-align:right;font-size:9px!important;color:#89837d!important}.billing-intro>.billing-invoice-note{max-width:none;margin:12px 0 0;font-size:11px;line-height:1.6}
      `}</style>
    </section>
  );
}
