import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const FloatingContactButtons = ({
  phoneNumber,
  whatsappMessage = "Hello, I would like to know more about your services.",
  show = true,
}) => {

  if (!show || !phoneNumber) return null;

  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    /* Original floating button position & sizing (overlapped mobile hero copy/CTA):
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
    */
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-3 z-[9999] flex flex-col items-center gap-2.5 md:bottom-6 md:left-4 md:right-auto md:gap-3">
      <a
        href={`tel:${phoneNumber}`}
        aria-label="Call us"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5722] text-white shadow-lg transition-transform duration-200 hover:scale-110 md:h-12 md:w-12"
      >
        <FaPhoneAlt className="h-4 w-4 md:h-5 md:w-5" />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform duration-200 hover:scale-110 md:h-12 md:w-12"
      >
        <FaWhatsapp className="h-6 w-6 md:h-7 md:w-7" />
      </a>
    </div>
  );
};

export default FloatingContactButtons;