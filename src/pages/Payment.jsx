import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import PaymentComponent from "../components/PaymentComponent.jsx";

export default function PaymentPage() {
  return (
    <>
      <Navbar theme="light" />
      <PaymentComponent />
      <Footer />
    </>
  );
}
