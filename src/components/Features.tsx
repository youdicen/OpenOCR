import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldAlert, Zap, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [telemetry, setTelemetry] = useState('');

  useEffect(() => {
    // Reveal animation
    let ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, sectionRef);

    // Telemetry Typewriter Simulation
    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let interval = setInterval(() => {
      let str = '';
      for(let i=0; i<8; i++) str += chars[Math.floor(Math.random() * chars.length)];
      setTelemetry(`HASH: ${str}`);
    }, 100);

    return () => {
      ctx.revert();
      clearInterval(interval);
    };
  }, []);

  const setCardRef = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section id="features" ref={sectionRef} className="py-32 px-6 bg-charcoal">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center mb-24">
          <span className="text-clay tracking-widest uppercase text-xs font-bold mb-4 font-sans-body">Capacidades Centrales</span>
          <h2 className="text-4xl md:text-6xl text-cream font-bold leading-tight">
            La Fusión Orgánica <br /> 
            <span className="font-drama text-moss">de Máquina y Privacidad</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div ref={setCardRef} className="bg-[#222222] p-8 rounded-[2.5rem] border border-white/5 hover:border-moss/40 transition-colors group">
            <div className="w-14 h-14 rounded-full bg-moss/20 flex items-center justify-center mb-10 text-moss">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-2xl text-cream font-bold mb-4">Privacidad Total</h3>
            <p className="text-cream/50 font-sans-body leading-relaxed">
              Procesamiento 100% Client-Side. Ninguna imagen o dato personal abandona el dispositivo del usuario. Todo ocurre en la memoria local del navegador.
            </p>
            {/* Shuffler UI */}
            <div className="mt-8 h-20 bg-charcoal rounded-2xl flex items-center px-4 overflow-hidden border border-white/5 relative">
              <div className="absolute left-0 w-full h-full bg-moss/10 animate-pulse"></div>
              <span className="font-data text-moss text-xs tracking-widest z-10">LOCAL_SANDBOX_ACTIVE</span>
            </div>
          </div>

          {/* Card 2 */}
          <div ref={setCardRef} className="bg-[#222222] p-8 rounded-[2.5rem] border border-white/5 hover:border-clay/40 transition-colors group">
            <div className="w-14 h-14 rounded-full bg-clay/20 flex items-center justify-center mb-10 text-clay">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-2xl text-cream font-bold mb-4">Velocidad Extrema</h3>
            <p className="text-cream/50 font-sans-body leading-relaxed">
              Tesseract.js y WebAssembly optimizan la extracción óptica, reduciendo la fricción a milisegundos.
            </p>
            {/* Scheduler UI */}
            <div className="mt-8 h-20 bg-charcoal rounded-2xl flex items-center px-4 overflow-hidden border border-white/5">
              <div className="flex gap-2">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className="w-2 h-8 bg-clay/30 rounded-full" style={{
                    animation: `pulse-height 1s ease-in-out infinite alternate`,
                    animationDelay: `${i * 0.2}s`
                  }}></div>
                ))}
              </div>
              <style>{`
                @keyframes pulse-height {
                  0% { height: 0.5rem; opacity: 0.3; }
                  100% { height: 2.5rem; opacity: 1; background-color: #CC5833; }
                }
              `}</style>
            </div>
          </div>

          {/* Card 3 */}
          <div ref={setCardRef} className="bg-[#222222] p-8 rounded-[2.5rem] border border-white/5 hover:border-cream/40 transition-colors group">
            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-10 text-cream">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-2xl text-cream font-bold mb-4">Validación Instantánea</h3>
            <p className="text-cream/50 font-sans-body leading-relaxed">
              Algoritmos Regex robustos diseñados por Sidere AI para aislar automáticamente nombres, fechas y números de identificación.
            </p>
            {/* Telemetry UI */}
            <div className="mt-8 h-20 bg-[#111] rounded-2xl flex flex-col justify-center px-4 border border-white/5 shadow-[inset_0_4px_20px_rgba(0,0,0,0.5)]">
              <span className="font-data text-green-400 text-xs">STATUS: PARSING...</span>
              <span className="font-data text-white/40 text-[10px] mt-1 break-all">{telemetry}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
