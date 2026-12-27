import { buildWhatsAppLink } from "../utils/whatsapp";

export default function WhatsAppLink({ product = "general inquiry", className = "", children }) {
  return (
    <a
      href={buildWhatsAppLink(product)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
