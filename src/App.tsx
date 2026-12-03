// Antryon - Identificacao: composicao principal das secoes do site.
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Problems from './components/Problems';
import Solutions from './components/Solutions';
import Portfolio from './components/Portfolio';
import Stats from './components/Stats';
import About from './components/About';
import Scarcity from './components/Scarcity';
import Curiosity from './components/Curiosity';
import Offer from './components/Offer';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CustomCursor from './components/CustomCursor';
import { useHasFinePointer } from './hooks/useHasFinePointer';
import { useEffect } from 'react';

export default function App() {
  const temPonteiroFino = useHasFinePointer();

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      'section:not([data-scroll-ready]), .glass, [class*="rounded-"][class*="border"]'
    );
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.setProperty('--scroll-delay', `${Math.min(index % 4, 3) * 80}ms`);
      element.style.setProperty('--scroll-tilt', index % 2 === 0 ? '5deg' : '-5deg');
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`min-h-screen bg-ink ${temPonteiroFino ? 'cursor-none-desktop' : ''}`}>
      {temPonteiroFino && <CustomCursor />}
      <Navbar />
      <Hero />
      <Marquee />
      <Problems />
      <Solutions />
      <Portfolio />
      <Stats />
      <About />
      <Scarcity />
      <Curiosity />
      <Offer />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
