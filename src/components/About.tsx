// Antryon - Identificacao: secao institucional sobre a empresa.
import { PenTool } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { FOUNDER } from '../data';
import ParticleBackground from './ParticleBackground';

export default function About() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="sobre" className="relative overflow-hidden py-24">
      <ParticleBackground colorRgb="0, 183, 255" density={24} />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div ref={ref} className="reveal flex flex-col items-center gap-10 md:flex-row">
          <div className="relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full glass">
            <span className="font-display text-3xl font-extrabold">
              <img src="/antryon/logo.png" alt="Logo Antryon" className="h-24 w-24 object-contain" />
            </span>
            <span className="absolute -bottom-2 -right-2 rounded-full bg-neon px-3 py-1 text-[10px] font-semibold text-ink">
              Desde 2026
            </span>
          </div>

          <div>
            <span className="section-eyebrow">Sobre a Antryon</span>
            <h2 className="mt-3 font-display text-2xl font-semibold md:text-3xl">
              Tecnologia com propósito, feita para negócios reais.
            </h2>
            <p className="mt-4 max-w-2xl text-white/60">{FOUNDER.bio}</p>
            <p className="mt-6 flex items-center gap-2 font-display italic text-white/60">
              <PenTool className="h-4 w-4" /> Equipe Antryon
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
