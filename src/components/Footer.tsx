// Antryon - Identificacao: rodape com redes sociais e copyright.
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { whatsappLink } from '../data';

// TODO: substituir pelos perfis reais da Antryon assim que estiverem
// disponíveis. Manter github.com/instagram.com/linkedin.com genéricos
// aqui prejudica a credibilidade — quem clica espera cair no perfil
// da empresa, não na home da rede.
const SOCIALS = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:contato@antryon.com', label: 'E-mail' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center md:flex-row md:justify-between md:text-left">
        
        {/* Nova logo idêntica à do Hero */}
        <div className="flex items-center gap-2">
          <img src="/antryon/logo.png" alt="Antryon" className="h-10 w-10 object-contain" />
          <span className="font-display text-2xl font-bold tracking-tight text-neon">Antryon</span>
        </div>

        {/* Lista de Redes Sociais */}
        <nav className="flex gap-5">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-white/50 transition-colors hover:text-neon"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
          <a
            href={whatsappLink('Olá! Vim pelo site da Antryon.')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/50 transition-colors hover:text-whats"
          >
            WhatsApp
          </a>
        </nav>

        {/* Copyright */}
        <p className="text-xs text-white/60">
          © {new Date().getFullYear()} Antryon. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}