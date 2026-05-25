import { Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-16 py-8 border-t border-[#E8E4DC]" style={{ background: '#FAF9F7' }}>
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-3 items-center">
          <span
            className="font-serif text-sm font-bold text-[#111110]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Viyata Ruta
          </span>

          <a
            href="mailto:viyataruta@gmail.com"
            className="font-sans text-xs text-[#6B6A66] hover:text-[#111110] transition-colors duration-300 text-center"
          >
            viyataruta@gmail.com
          </a>

          <div className="flex justify-end">
            <a
              href="https://linkedin.com/in/viyata-ruta"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6B6A66] hover:text-[#111110] transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        <p className="font-sans text-[10px] text-[#6B6A66] text-center mt-4 tracking-wide">
          © 2026 Viyata Ruta. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
