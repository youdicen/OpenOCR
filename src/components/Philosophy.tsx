import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const container = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        y: '30%',
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
      
      gsap.from('.phil-text', {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 60%',
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1.5,
        ease: 'power3.out'
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={container} className="relative py-40 overflow-hidden flex items-center justify-center min-h-[90vh]">
      {/* Background layer */}
      <div 
        ref={imageRef}
        className="absolute -top-[20%] -bottom-[20%] left-0 right-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/philosophy-bg.jpg")` }}
      >
        <div className="absolute inset-0 bg-charcoal/80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="phil-text text-clay font-sans-body uppercase tracking-[0.3em] text-sm font-bold mb-8">El Enfoque Sidere AI</h2>
        <h3 className="phil-text text-4xl md:text-7xl text-cream font-bold leading-tight mb-12">
          La industria envía tus datos <br className="hidden md:block"/> a la nube. <br/> 
          <span className="font-drama text-moss italic">Nosotros no.</span>
        </h3>
        
        <p className="phil-text text-lg md:text-2xl text-cream/70 font-sans-body leading-relaxed max-w-2xl mx-auto">
          Cada llamada API expone información sensible. Construimos OpenOCR para correr enteramente en la capa del navegador, unificando el poder del aprendizaje automático con el confinamiento térmico de tu dispositivo local.
        </p>

        <div className="phil-text mt-16 w-[1px] h-32 bg-gradient-to-b from-clay to-transparent mx-auto"></div>
      </div>
    </section>
  );
}
