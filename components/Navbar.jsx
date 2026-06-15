import { useState, useEffect } from 'react';
import { Menu, X, Trophy } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Estrellas', href: '#estrellas' },
    { name: 'Equipos', href: '#equipos' },
    { name: 'Fixture', href: '#fixture' },
    { name: 'Bracket', href: '#bracket' },
    { name: 'Sedes', href: '#sedes' },
    { name: 'Goleadores', href: '#goleadores' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-4 glass-panel border-b border-white/5 bg-black/60'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo / Brand */}
          <a href="#inicio" className="flex items-center gap-2.5 group cursor-pointer">
            <div className="relative">
              <Trophy className="w-7 h-7 text-fifa-gold transition-transform duration-500 group-hover:rotate-[360deg] filter drop-shadow-[0_0_8px_rgba(255,215,0,0.6)]" />
              <div className="absolute inset-0 bg-fifa-gold/25 blur-md rounded-full -z-10 group-hover:scale-150 transition-all duration-500"></div>
            </div>
            <span className="text-xl font-black tracking-widest uppercase italic bg-gradient-to-r from-white via-slate-100 to-electric-blue bg-clip-text text-transparent transition-all duration-300">
              FIFA<span className="text-fifa-gold">26</span>
            </span>
          </a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-bold tracking-widest uppercase text-slate-300 hover:text-fifa-gold hover:scale-105 transform transition-all duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-fifa-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Action button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#bracket"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-fifa-gold to-yellow-600 text-black text-[10px] font-black tracking-widest uppercase glow-gold hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Fase Final
            </a>
          </div>

          {/* Mobile Hamburguer button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Cerrar menu' : 'Abrir menu'}
              aria-expanded={isOpen}
              className="p-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-slate-300"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-white/5 absolute top-22 left-0 right-0 py-6 px-6 flex flex-col gap-4 animate-fade-in shadow-2xl bg-black/90">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-sm font-bold uppercase tracking-wider text-slate-300 hover:text-fifa-gold py-2.5 border-b border-white/5 transition-all"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#bracket"
            onClick={() => setIsOpen(false)}
            className="w-full text-center py-3.5 rounded-xl bg-gradient-to-r from-fifa-gold to-yellow-600 text-black text-xs font-black tracking-widest uppercase glow-gold"
          >
            Fase Final
          </a>
        </div>
      )}
    </nav>
  );
}
