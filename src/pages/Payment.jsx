import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
// Preserved legacy checkout component: ../components/PaymentComponent.jsx
// Preserved one-time-only checkout: ../components/PlanPaymentComponent.jsx
// import PlanPaymentComponent from "../components/PlanPaymentComponent.jsx";
import BillingPaymentComponent from "../components/BillingPaymentComponent.jsx";

export default function PaymentPage() {
  return (
    <>
      <Navbar theme="light" />
      {/* <PaymentComponent /> Legacy amount-based checkout retained for recovery. */}
      {/* <PlanPaymentComponent /> Previous one-time-only checkout is preserved. */}
      <BillingPaymentComponent />
      <Footer />
    </>
  );
}
