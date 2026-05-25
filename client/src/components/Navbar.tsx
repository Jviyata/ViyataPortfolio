import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';
import { Linkedin, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

const navLinks = [
  { name: 'Work', path: '/#portfolio' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-[#FAF9F7]/90 backdrop-blur-md border-b border-[#E8E4DC]'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <Link href="/">
            <span
              className="font-serif text-lg font-bold tracking-tight text-[#111110] cursor-pointer select-none"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Viyata Ruta
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.path}>
                <span className="font-sans text-sm font-medium text-[#6B6A66] hover:text-[#111110] transition-colors duration-300 cursor-pointer">
                  {link.name}
                </span>
              </Link>
            ))}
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

          <button
            className="md:hidden text-[#111110] p-1"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-[#FAF9F7] flex flex-col justify-center px-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
          >
            <button
              className="absolute top-5 right-6 text-[#6B6A66] hover:text-[#111110] transition-colors"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>

            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.4, delay: i * 0.07, ease }}
                >
                  <Link href={link.path}>
                    <span
                      className="font-serif text-4xl font-bold text-[#111110] cursor-pointer hover:text-[#6B6A66] transition-colors duration-300"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {link.name}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="absolute bottom-8 left-10 flex items-center gap-4">
              <a
                href="https://linkedin.com/in/viyata-ruta"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6B6A66] hover:text-[#111110] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <span className="text-xs font-sans text-[#6B6A66] tracking-widest uppercase">
                viyataruta@gmail.com
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
