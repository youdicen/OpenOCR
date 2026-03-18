import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.2
      });
      gsap.from('.hero-subtitle', {
        opacity: 0,
        duration: 2,
        delay: 0.8,
        ease: 'power2.out'
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full h-[100dvh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image & Gradient */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/hero-bg.jpg")` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/30 via-charcoal/60 to-charcoal"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto mt-20">
        <h1 className="hero-title text-5xl md:text-8xl lg:text-[10rem] text-cream tracking-tighter leading-[0.85] font-black">
          Open<span className="text-moss">OCR</span>
        </h1>
        <h2 className="hero-title text-3xl md:text-5xl lg:text-7xl text-cream mt-2 font-light">
          by <span className="font-drama text-clay opacity-90">Sidere AI</span>
        </h2>

        <p className="hero-subtitle mt-8 text-cream/80 max-w-xl text-lg md:text-xl font-sans-body leading-relaxed border-l-2 border-clay pl-4 text-left">
          La privacidad no es opcional. Extrae datos de identidad en milisegundos sin que una sola imagen escape de tu dispositivo.
        </p>

        <a href="#protocol" className="hero-title mt-12 magnetic-btn group bg-cream text-charcoal px-10 py-5 rounded-full text-lg font-bold tracking-wide shadow-2xl shadow-moss/20">
          <span className="magnetic-layer bg-moss"></span>
          <span className="magnetic-btn-inner group-hover:text-cream flex items-center gap-3">
            <span>Iniciar Escáner</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </span>
        </a>
      </div>
    </section>
  );
}
