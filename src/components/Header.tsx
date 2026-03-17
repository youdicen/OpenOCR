import { useEffect, useState } from 'react';
import { ScanFace } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out flex items-center justify-between px-6 py-3 rounded-full border ${scrolled ? 'bg-charcoal/80 backdrop-blur-md border-white/10 w-[90%] md:w-[60%]' : 'bg-transparent border-transparent w-[95%] md:w-[80%]'}`}>
      <div className="flex items-center gap-2">
        <ScanFace className={`w-6 h-6 ${scrolled ? 'text-cream' : 'text-charcoal'}`} />
        <span className={`font-sans-title font-bold text-lg tracking-wide ${scrolled ? 'text-cream' : 'text-charcoal'}`}>
          OpenOCR
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-6">
        <a href="#features" className={`text-sm font-medium hover:opacity-70 transition-opacity ${scrolled ? 'text-cream' : 'text-charcoal'}`}>Características</a>
        <a href="#philosophy" className={`text-sm font-medium hover:opacity-70 transition-opacity ${scrolled ? 'text-cream' : 'text-charcoal'}`}>Filosofía</a>
      </div>

      <a href="#protocol" className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-colors duration-300 ${scrolled ? 'bg-cream text-charcoal hover:bg-clay hover:text-white' : 'bg-charcoal text-cream hover:bg-moss'}`}>
        Probar Demo
      </a>
    </header>
  );
}
