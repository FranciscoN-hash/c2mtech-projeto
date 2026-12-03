import { motion } from 'framer-motion';
import { useReveal } from '../hooks/useReveal';
import ParticleBackground from './ParticleBackground';

export default function Scarcity() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="relative overflow-hidden py-12 px-6">
      <ParticleBackground colorRgb="245, 158, 11" density={18} />

      <div
        ref={ref}
        className="reveal relative z-10 mx-auto max-w-3xl p-8 md:p-10 rounded-3xl bg-amber-500/10 border border-amber-500/20 backdrop-blur-sm flex flex-col items-center gap-3 text-center shadow-[0_0_50px_-12px_rgba(245,158,11,0.15)]"
      >
        {/* Tag de Destaque */}
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-[0.2em]"
        >
          Atendimento Limitado
        </motion.span>

        {/* Mensagem honesta: sem contador fabricado que reseta a cada visita */}
        <p className="font-display text-2xl md:text-4xl font-extrabold text-white">
          Trabalhamos com um número reduzido de projetos por mês
        </p>

        {/* Texto de suporte */}
        <p className="text-sm md:text-base text-gray-400 max-w-md">
          Isso garante suporte próximo e entrega de alta performance para cada cliente.
          Fale com a gente para saber a disponibilidade atual.
        </p>
      </div>
    </section>
  );
}
// Antryon - Identificacao: secao de escassez e urgencia comercial.
