
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918958540576"
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Global Wings Vacations on WhatsApp"
    >
      <MessageCircle size={27} />
      <span>Chat with us</span>
    </a>
  );
}
