import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const FloatingContactButtons = ({
  phoneNumber,
  whatsappMessage = "Hello, I would like to know more about your services.",
  show = true,
}) => {

  if (!show || !phoneNumber) return null;

  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="fixed bottom-6 left-4 z-[9999] flex flex-col items-center gap-3">
      <a
        href={`tel:${phoneNumber}`}
        aria-label="Call us"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5722] text-white shadow-lg transition-transform duration-200 hover:scale-110"
      >
        <FaPhoneAlt className="h-5 w-5" />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform duration-200 hover:scale-110"
      >
        <FaWhatsapp className="h-7 w-7" />
      </a>
    </div>
  );
};

export default FloatingContactButtons;