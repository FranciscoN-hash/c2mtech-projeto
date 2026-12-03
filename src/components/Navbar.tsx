// Antryon - Identificacao: navegacao principal da pagina.
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Trava o scroll do body enquanto o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = menuAberto ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuAberto]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || menuAberto ? 'bg-ink/85 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex flex-col items-start leading-none group">
          <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tighter uppercase">
            <img src="/antryon/logo.png" alt="" aria-hidden="true" className="h-9 w-9 object-contain" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon via-white to-neon">
              Antryon
            </span>
          </h1>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-white/70">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-neon">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#oferta"
          className="hidden sm:inline-flex rounded-full border border-neon/40 px-5 py-2 text-xs font-semibold tracking-wide text-neon transition-colors hover:bg-neon hover:text-ink"
        >
          Fale Conosco
        </a>

        {/* Botão do menu mobile — só existe abaixo de md */}
        <button
          onClick={() => setMenuAberto((v) => !v)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white"
        >
          {menuAberto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Painel do menu mobile */}
      <AnimatePresence>
        {menuAberto && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-white/5 bg-ink/95 backdrop-blur-md"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMenuAberto(false)}
                    className="block py-3 text-base text-white/80 transition-colors hover:text-neon"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.05 }}
                className="pt-2"
              >
                <a
                  href="#oferta"
                  onClick={() => setMenuAberto(false)}
                  className="block rounded-full bg-neon px-5 py-3 text-center text-sm font-semibold text-ink"
                >
                  Fale Conosco
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
