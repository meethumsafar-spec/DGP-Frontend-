import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api.js";

const MESSAGES = {
  paid: "Payment successful. Your invoice will arrive by email.",
  pending: "Your payment is being confirmed. Please do not pay again; we will email you.",
};

const loadRazorpay = () => new Promise((resolve, reject) => {
  if (window.Razorpay) return resolve();
  const script = document.createElement("script");
  script.src = "https://checkout.razorpay.com/v1/checkout.js";
  script.onload = resolve;
  script.onerror = () => { script.remove(); reject(new Error("Checkout could not load. Check your connection.")); };
  document.body.appendChild(script);
});

export default function useCheckout() {
  const [params, setParams] = useSearchParams();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [checkoutPhase, setCheckoutPhase] = useState("idle");
  const handled = useRef(false);

  const run = async (task) => {
    setBusy(true);
    setCheckoutPhase("starting");
    setStatus("");
    try {
      const state = await task();
      if (state) setStatus(MESSAGES[state]);
    } catch (error) {
      setStatus(error.response?.data?.error || error.message || "Something went wrong.");
    } finally {
      setBusy(false);
      setCheckoutPhase("idle");
    }
  };

  const post = async (path, body) => (await api.post(`/payment/${path}`, body)).data;

  const pay = (provider, details) => run(async () => {
    const body = { ...details, requestId: crypto.randomUUID() };
    if (provider === "paypal") {
      const { approvalUrl } = await post("paypal/start", body);
      window.location.assign(approvalUrl);
      return new Promise(() => {}); // stay busy while leaving the page
    }
    await loadRazorpay();
    const order = await post("razorpay/start", body);
    return new Promise((resolve, reject) => {
      const checkout = new window.Razorpay({
        key: order.key,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: "Digital Growth Partner",
        prefill: { name: details.name, email: details.email },
        handler: (response) => {
          setCheckoutPhase("verifying");
          post("razorpay/verify", response).then((r) => resolve(r.state), reject);
        },
        modal: { ondismiss: () => resolve() },
      });
      checkout.on("payment.failed", (response) => {
        reject(new Error(response.error?.description || "Razorpay could not complete the payment."));
      });
      // Prevent duplicate orders while making the active checkout state clear.
      setCheckoutPhase("provider");
      checkout.open();
    });
  });

  useEffect(() => {
    const result = params.get("paypal");
    if (!result || handled.current) return;
    handled.current = true;
    const clear = () => setParams(params.get("plan") ? { plan: params.get("plan") } : {}, { replace: true });
    if (result === "cancel") {
      setStatus("Checkout was cancelled. You have not been charged.");
      return clear();
    }
    run(async () => {
      const r = await post("paypal/capture", { orderId: params.get("token") });
      return r.state;
    }).finally(clear);
  }, []);

  return { pay, status, busy, checkoutPhase, planKey: params.get("plan") };
}
