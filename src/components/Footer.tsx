export default function Footer() {
  return (
    <footer className="bg-[#111] pt-24 pb-12 px-6 rounded-t-[3rem] border-t border-white/5 relative z-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12 border-b border-white/5 pb-12">
        
        <div>
          <h2 className="text-3xl font-sans-title font-bold text-cream tracking-tight mb-2">
            Open<span className="text-moss">OCR</span>
          </h2>
          <p className="text-cream/50 font-sans-body max-w-sm">
            Validación biométrica e identidad acelerada por Sidere AI en el navegador.
          </p>
        </div>

        <div className="flex gap-12">
          <nav className="flex flex-col gap-4">
            <span className="text-white/30 text-xs font-bold uppercase tracking-wider">Desarrollo</span>
            <a href="#" className="text-cream hover:text-clay transition-colors text-sm">Sidere AI Platform</a>
            <a href="#" className="text-cream hover:text-clay transition-colors text-sm">Documentación</a>
          </nav>
          <nav className="flex flex-col gap-4">
            <span className="text-white/30 text-xs font-bold uppercase tracking-wider">Políticas</span>
            <a href="#" className="text-cream hover:text-clay transition-colors text-sm">Privacidad por Diseño</a>
            <a href="#" className="text-cream hover:text-clay transition-colors text-sm">Términos Legales</a>
          </nav>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/30 text-xs font-bold tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Sidere AI.
        </p>
        
        <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
          <span className="text-green-400 font-data text-[10px] tracking-widest uppercase">Operativo • Cliente Seguro</span>
        </div>
      </div>
    </footer>
  );
}
