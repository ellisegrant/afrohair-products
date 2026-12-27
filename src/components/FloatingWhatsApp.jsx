import WhatsAppLink from "./WhatsAppLink";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  return (
    <WhatsAppLink
      product="general inquiry"
      className="fixed right-5.5 bottom-5.5 w-14.5 h-14.5 bg-brand-whatsapp rounded-full flex items-center justify-center shadow-xl z-200 transition-transform hover:scale-108"
    >
      <WhatsAppIcon className="w-7.5 h-7.5 text-white" />
    </WhatsAppLink>
  );
}
