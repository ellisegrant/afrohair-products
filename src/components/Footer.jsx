import WhatsAppLink from "./WhatsAppLink";
import { formattedWhatsAppNumber } from "../utils/whatsapp";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-brand-black text-white/75 pt-15">
      <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7.5 pb-10 border-b border-white/10">
        <div>
          <a href="#home" className="font-serif text-2xl font-bold text-white mb-3.5 inline-block">
            Afrodev <span className="text-brand-gold">Hair</span>
          </a>
          <p className="text-[0.88rem]">
            Genuine Kirkland Minoxidil and hair growth essentials, delivered across Ghana.
          </p>
        </div>

        <div>
          <h4 className="text-white mb-4 text-[0.95rem]">Quick Links</h4>
          <a href="#products" className="block text-[0.88rem] mb-2.5 opacity-85 hover:opacity-100 hover:text-brand-gold-light">
            Products
          </a>
          <a href="#how-it-works" className="block text-[0.88rem] mb-2.5 opacity-85 hover:opacity-100 hover:text-brand-gold-light">
            How It Works
          </a>
          <a href="#about" className="block text-[0.88rem] mb-2.5 opacity-85 hover:opacity-100 hover:text-brand-gold-light">
            About
          </a>
          <a href="#faq" className="block text-[0.88rem] mb-2.5 opacity-85 hover:opacity-100 hover:text-brand-gold-light">
            FAQ
          </a>
        </div>

        <div>
          <h4 className="text-white mb-4 text-[0.95rem]">Contact</h4>
          <p className="text-[0.88rem] mb-2.5">
            WhatsApp:{" "}
            <WhatsAppLink product="general inquiry" className="hover:text-brand-gold-light">
              {formattedWhatsAppNumber()}
            </WhatsAppLink>
          </p>
          <p className="text-[0.88rem] mb-2.5">
            Email: <a href="mailto:orders@afrodevhair.com" className="hover:text-brand-gold-light">orders@afrodevhair.com</a>
          </p>
          <p className="text-[0.88rem] mb-2.5">Based in Accra, Ghana</p>
        </div>

        <div>
          <h4 className="text-white mb-4 text-[0.95rem]">Follow Us</h4>
          <div className="flex gap-3.5 flex-wrap">
            <a href="#" className="text-[0.88rem] opacity-85 hover:opacity-100 hover:text-brand-gold-light">Instagram</a>
            <a href="#" className="text-[0.88rem] opacity-85 hover:opacity-100 hover:text-brand-gold-light">TikTok</a>
            <a href="#" className="text-[0.88rem] opacity-85 hover:opacity-100 hover:text-brand-gold-light">Facebook</a>
          </div>
        </div>
      </div>

      <div className="max-w-[1180px] mx-auto px-6 text-center py-5 text-[0.8rem] text-white/50">
        <p>&copy; {year} Afrodev Hair Products. All rights reserved.</p>
      </div>
    </footer>
  );
}
