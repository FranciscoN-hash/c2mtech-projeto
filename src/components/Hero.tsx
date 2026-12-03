// Antryon - Identificacao: secao principal de apresentacao e chamadas para acao.
import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { whatsappLink } from '../data';

const Hero3D = lazy(() => import('./Hero3D'));

export default function Hero() {
  return (
    <div id="top" className="relative w-full min-h-screen bg-[#07182F] text-white overflow-hidden font-sans">
      {/* Fundo da marca Antryon usado diretamente no hero */}
      <div className="absolute inset-0">
        <img
          src="/antryon/wallpaper-desktop.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07182F] via-[#07182F]/90 to-[#07182F]/25" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_50%,rgba(106,183,255,0.18),transparent_34%)]" />
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>
      </div>

      {/* Conteúdo de Texto e Conversão */}
      <div className="relative z-10 w-full min-h-screen flex flex-col justify-center">
        <main className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 sm:px-12 md:px-16 py-24">

          {/* Alinhamento de UI Premium (Esquerda) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-7/12 flex flex-col text-left pr-0 md:pr-12"
          >

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.08]">
              Seu próximo cliente <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-neon">
                pode estar a um clique
              </span> <br />
              de você.
            </h1>

            <p className="text-base sm:text-lg text-gray-400 font-normal leading-relaxed mb-8 max-w-xl">
              Criamos sites e sistemas sob medida para apresentar melhor sua empresa, atrair oportunidades e transformar visitas em novos negócios.
            </p>

            {/* Principais serviços e benefícios */}
            <div className="flex flex-wrap gap-2 mb-10">
              {["Sites profissionais", "Sistemas sob medida", "Experiência mobile", "SEO técnico", "Alta performance"].map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-md bg-white/[0.02] border border-white/[0.05] text-xs font-medium text-gray-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Chamadas para Ação — agora funcionais, reaproveitando o MagneticButton do design system */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <MagneticButton
                href={whatsappLink('Olá! Quero iniciar um projeto com a Antryon.')}
                variant="neon"
                className="px-7 py-3.5 text-sm pointer-events-auto"
              >
                Iniciar um Projeto
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </MagneticButton>

              <MagneticButton
                href="#portfolio"
                variant="ghost"
                className="px-7 py-3.5 text-sm pointer-events-auto"
              >
                Conhecer Portfólio
              </MagneticButton>
            </div>

          </motion.div>

          {/* Marca Antryon em destaque no lado direito */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82, rotateY: -18 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.1, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full md:w-5/12 h-64 md:h-[520px] flex items-center justify-center"
          >
            <div className="absolute h-[78%] w-[78%] rounded-full bg-neon/10 blur-3xl" />
            <div className="absolute bottom-8 right-8 z-20 hidden md:block text-right">
              <p className="text-xs tracking-[0.35em] text-neon/80">IDENTIDADE DIGITAL</p>
              <p className="mt-1 text-sm text-white/55">Estratégia / Design / Tecnologia</p>
            </div>
          </motion.div>

        </main>
      </div>

    </div>
  );
}
