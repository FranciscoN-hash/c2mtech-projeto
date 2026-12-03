import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const SELETOR_INTERATIVO = 'a, button, input, textarea, [role="button"], [data-cursor-hover]';

/**
 * Substitui o cursor nativo por um ponto + anel neon que segue o mouse.
 * Só é montado em dispositivos com ponteiro fino (mouse/trackpad) — em
 * telas de toque isso não faz sentido e o componente nem chega a renderizar
 * (ver checagem de suporte em App.tsx / hook useHasFinePointer abaixo).
 */
export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // O ponto central segue o mouse 1:1; o anel externo persegue com uma
  // leve inércia (spring), criando a sensação de "atraso" suave.
  const springConfig = { damping: 28, stiffness: 320, mass: 0.5 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    }

    function onMouseOver(e: MouseEvent) {
      const alvo = e.target as HTMLElement;
      if (alvo.closest(SELETOR_INTERATIVO)) setIsHovering(true);
    }

    function onMouseOut(e: MouseEvent) {
      const alvo = e.target as HTMLElement;
      if (alvo.closest(SELETOR_INTERATIVO)) setIsHovering(false);
    }

    function onMouseLeaveWindow() {
      setIsVisible(false);
    }

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    document.addEventListener('mouseleave', onMouseLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Ponto central — segue o mouse exatamente */}
      <motion.div
        className="fixed left-0 top-0 rounded-full bg-neon"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? 6 : 8,
          height: isHovering ? 6 : 8,
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Anel externo — persegue com leve atraso, cresce e brilha ao passar sobre algo clicável */}
      <motion.div
        className="fixed left-0 top-0 rounded-full border-2 border-neon"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: '0 0 16px rgba(0, 183, 255, 0.5)',
        }}
        animate={{
          width: isHovering ? 52 : 30,
          height: isHovering ? 52 : 30,
          borderColor: isHovering ? 'rgba(255, 201, 60, 0.9)' : 'rgba(0, 183, 255, 0.6)',
          backgroundColor: isHovering ? 'rgba(255, 201, 60, 0.08)' : 'rgba(0, 183, 255, 0)',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      />
    </div>
  );
}
// Antryon - Identificacao: cursor personalizado para dispositivos com mouse.
