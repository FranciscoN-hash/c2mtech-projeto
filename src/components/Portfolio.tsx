import { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO } from '../data';
import { useReveal } from '../hooks/useReveal';
import ParticleBackground from './ParticleBackground';

export default function Portfolio() {
  const [, setActiveProject] = useState<number | null>(null);
  const headingRef = useReveal<HTMLHeadingElement>();

  return (
    <section id="portfolio" className="relative overflow-hidden py-20">
      <ParticleBackground colorRgb="106, 183, 255" density={28} />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <h2 ref={headingRef} className="reveal text-3xl font-bold text-white mb-10 text-center">
          Portfólio
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PORTFOLIO.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
              className="group bg-white/5 rounded-xl overflow-hidden border border-white/10 p-5 flex flex-col justify-between
                         transition-all duration-300 ease-in-out
                         hover:-translate-y-2 hover:border-neon/50
                         hover:shadow-2xl hover:shadow-neon/20"
            >
              <div>
                <div className="overflow-hidden rounded-lg mb-4">
                  <img
                    src={project.mockupUrl}
                    alt={project.title}
                    width={480}
                    height={192}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-48 object-cover rounded-lg
                               transition-transform duration-500 ease-in-out
                               group-hover:scale-110"
                  />
                </div>
                <span className="text-xs text-neon uppercase tracking-wider">{project.category}</span>
                <h3 className="text-xl font-bold text-white mt-1 mb-2 group-hover:text-neon transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm mb-4 line-clamp-3">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-white/10 text-white/80 px-2.5 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
// Antryon - Identificacao: secao de projetos e portfolio.
