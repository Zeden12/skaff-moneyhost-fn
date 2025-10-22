import { Youtube, Instagram, X, Facebook, Linkedin } from "lucide-react";

const Footer = () => (
  <footer className="w-full bg-slate-900 border-t border-slate-700 mt-8">
    <div className="max-w-6xl mx-auto px-6 py-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col text-center sm:text-left order-1 sm:order-1">
          <div className="text-white font-bold text-sm sm:text-base tracking-wide">
            SKAFF MONEY HOST
          </div>
          <div className="text-slate-400 text-xs sm:text-sm mt-2">
            1234 Kigali Rd., Nyarugenge, Kigali
            <div>Phone: +250 788 000 000</div>
            <div>Email: info@skaffmoneyhost.test</div>
          </div>
        </div>

        <div className="text-slate-400 text-xs sm:text-sm text-center order-3 sm:order-2">
          © SKAFF MONEY HOST – 2025
        </div>

        <div className="flex items-center gap-3 order-2 sm:order-3">
          <a
            href="#"
            className="text-slate-400 hover:text-red-500 transition-colors duration-200"
            aria-label="YouTube"
          >
            <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
          <a
            href="#"
            className="text-slate-400 hover:text-pink-500 transition-colors duration-200"
            aria-label="Instagram"
          >
            <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
          <a
            href="#"
            className="text-slate-400 hover:text-blue-500 transition-colors duration-200"
            aria-label="Facebook"
          >
            <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
          <a
            href="#"
            className="text-slate-400 hover:text-blue-600 transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
          <a
            href="#"
            className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
            aria-label="X (Twitter)"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
