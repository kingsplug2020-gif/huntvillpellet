import { MessageCircle } from "lucide-react";

export default function WhatsAppWidget() {
  const phoneNumber = "19365557355"; // Format: country code + number
  const message = "Hello, I'm interested in your biomass fuel products.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300"
      data-testid="button-whatsapp"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 text-white" />
    </a>
  );
}
