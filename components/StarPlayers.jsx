import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Shield, Sparkles } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import Flag from './Flag';

const PLAYERS_DATA = [
  { id: 'messi', name: 'Lionel Messi', rating: 94, team: 'Argentina', flag: '🇦🇷', age: 38, pos: 'DEL', club: 'Inter Miami', stats: { pac: 85, sho: 92, pas: 94, dri: 96, def: 39, phy: 68 }, img: '/imagenes/jugadores/messi.png', aura: 'rgba(255,215,0,0.3)', color: 'from-amber-400 to-yellow-600' },
  { id: 'mbappe', name: 'Kylian Mbappé', rating: 93, team: 'Francia', flag: '🇫🇷', age: 27, pos: 'DEL', club: 'Real Madrid', stats: { pac: 98, sho: 91, pas: 82, dri: 93, def: 38, phy: 80 }, img: '/imagenes/jugadores/mbappe.png', aura: 'rgba(255,215,0,0.3)', color: 'from-amber-400 to-yellow-600' },
  { id: 'haaland', name: 'Erling Haaland', rating: 92, team: 'Noruega', flag: '🇳🇴', age: 25, pos: 'DEL', club: 'Manchester City', stats: { pac: 90, sho: 94, pas: 68, dri: 82, def: 48, phy: 90 }, img: '/imagenes/jugadores/haaland.png', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' },
  { id: 'bellingham', name: 'Jude Bellingham', rating: 91, team: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', age: 22, pos: 'MC', club: 'Real Madrid', stats: { pac: 82, sho: 87, pas: 86, dri: 89, def: 80, phy: 85 }, img: '/imagenes/jugadores/bellingham.png', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' },
  { id: 'vinicius', name: 'Vinicius Jr', rating: 91, team: 'Brasil', flag: '🇧🇷', age: 25, pos: 'DEL', club: 'Real Madrid', stats: { pac: 96, sho: 85, pas: 80, dri: 92, def: 30, phy: 70 }, img: '/imagenes/jugadores/vinicius.png', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' },
  { id: 'yamal', name: 'Lamine Yamal', rating: 89, team: 'España', flag: '🇪🇸', age: 18, pos: 'DEL', club: 'FC Barcelona', stats: { pac: 91, sho: 83, pas: 85, dri: 92, def: 35, phy: 62 }, img: '/imagenes/jugadores/lamine.jpg', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' },
  { id: 'musiala', name: 'Jamal Musiala', rating: 90, team: 'Alemania', flag: '🇩🇪', age: 23, pos: 'MCO', club: 'Bayern Múnich', stats: { pac: 86, sho: 84, pas: 85, dri: 93, def: 64, phy: 68 }, img: '/imagenes/jugadores/Jamal-Musiala.jpg', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' },
  { id: 'kane', name: 'Harry Kane', rating: 90, team: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', age: 32, pos: 'DEL', club: 'Bayern Múnich', stats: { pac: 70, sho: 94, pas: 85, dri: 84, def: 49, phy: 84 }, img: '/imagenes/jugadores/harry-kane.avif', aura: 'rgba(255,215,0,0.1)', color: 'from-amber-400 to-yellow-600' },
  { id: 'rodri', name: 'Rodri', rating: 91, team: 'España', flag: '🇪🇸', age: 29, pos: 'MCD', club: 'Manchester City', stats: { pac: 68, sho: 75, pas: 87, dri: 83, def: 90, phy: 86 }, img: '/imagenes/jugadores/rodrigo hernandez.jpeg', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' },
  { id: 'debruyne', name: 'Kevin De Bruyne', rating: 91, team: 'Bélgica', flag: '🇧🇪', age: 34, pos: 'MC', club: 'Manchester City', stats: { pac: 73, sho: 89, pas: 95, dri: 88, def: 66, phy: 79 }, img: '/imagenes/jugadores/kevin de bruyne.webp', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' },
  { id: 'pedri', name: 'Pedri', rating: 88, team: 'España', flag: '🇪🇸', age: 23, pos: 'MC', club: 'FC Barcelona', stats: { pac: 79, sho: 71, pas: 89, dri: 90, def: 70, phy: 66 }, img: '/imagenes/jugadores/Pedri.jpg', aura: 'rgba(255,215,0,0.1)', color: 'from-amber-400 to-yellow-600' },
  { id: 'valverde', name: 'Federico Valverde', rating: 89, team: 'Uruguay', flag: '🇺🇾', age: 27, pos: 'MC', club: 'Real Madrid', stats: { pac: 89, sho: 83, pas: 85, dri: 84, def: 81, phy: 83 }, img: '/imagenes/jugadores/federico-fede-valverde.jpg', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' },
  { id: 'saka', name: 'Bukayo Saka', rating: 89, team: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', age: 24, pos: 'DEL', club: 'Arsenal', stats: { pac: 88, sho: 84, pas: 83, dri: 89, def: 56, phy: 69 }, img: '/imagenes/jugadores/bukayo saka.webp', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' },
  { id: 'alvarez', name: 'Julián Álvarez', rating: 88, team: 'Argentina', flag: '🇦🇷', age: 26, pos: 'DEL', club: 'Atlético de Madrid', stats: { pac: 85, sho: 87, pas: 79, dri: 83, def: 59, phy: 79 }, img: '/imagenes/jugadores/julian alvarez.jfif', aura: 'rgba(255,215,0,0.1)', color: 'from-amber-400 to-yellow-600' },
  { id: 'leao', name: 'Rafael Leão', rating: 89, team: 'Portugal', flag: '🇵🇹', age: 26, pos: 'DEL', club: 'AC Milan', stats: { pac: 94, sho: 83, pas: 79, dri: 90, def: 26, phy: 78 }, img: '/imagenes/jugadores/rafael-leao.webp', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' },
  { id: 'ronaldo', name: 'Cristiano Ronaldo', rating: 90, team: 'Portugal', flag: '🇵🇹', age: 41, pos: 'DEL', club: 'Al Nassr', stats: { pac: 81, sho: 92, pas: 77, dri: 83, def: 36, phy: 78 }, img: '/imagenes/jugadores/Cristiano_Ronaldo.jpg', aura: 'rgba(255,215,0,0.2)', color: 'from-amber-400 to-yellow-600' }
];

export default function StarPlayers() {
  const [showAll, setShowAll] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  
  const displayedPlayers = showAll ? PLAYERS_DATA : PLAYERS_DATA.slice(0, 8);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    // Calculate rotation (-12 to 12 degrees)
    const rotateX = (yc - y) / 8;
    const rotateY = (x - xc) / 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`;
    
    // Position specular sheen reflection
    const sheen = card.querySelector('.holographic-sheen');
    if (sheen) {
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      sheen.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255, 240, 153, 0.28) 0%, rgba(255, 255, 255, 0) 55%)`;
    }
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    const sheen = card.querySelector('.holographic-sheen');
    if (sheen) {
      sheen.style.background = 'transparent';
    }
  };

  return (
    <section id="estrellas" className="py-24 px-4 max-w-7xl mx-auto relative select-none">
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-fifa-gold/5 blur-[140px] rounded-full -z-10 animate-pulse"></div>

      {/* Section Header */}
      <div className="text-center mb-20">
        <span className="text-xs font-black tracking-widest text-fifa-gold uppercase flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4 text-fifa-gold" /> Colección Exclusiva
        </span>
        <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Las Estrellas del Mundial</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-4 font-light text-base">
          Tarjetas oficiales holográficas de las superestrellas que disputarán el campeonato mundial en 2026.
        </p>
      </div>

      {/* Grid of Players */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 px-4">
        {displayedPlayers.map((player) => (
          <div
            key={player.id}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => setSelectedPlayer(player)}
            className="group relative h-[440px] rounded-3xl overflow-hidden fc-card-gold cursor-pointer transition-all duration-300 ease-out flex flex-col justify-between p-5"
            style={{
              boxShadow: `0 15px 35px -15px ${player.aura}`,
            }}
          >
            {/* Specular glare reflection */}
            <div className="holographic-sheen"></div>

            {/* Futuristic hologram background grids */}
            <div className="absolute inset-0 hologram-grid opacity-[0.08] pointer-events-none"></div>

            {/* FUT-style Left Pillar (OVR, POS, FLAG) */}
            <div className="relative z-20 flex flex-col items-center gap-1 mt-4">
              <span className="text-4xl font-black text-grad-gold-metallic font-mono tracking-tighter leading-none">
                {player.rating}
              </span>
              <span className="text-[10px] font-black text-slate-400 tracking-wider uppercase font-mono">
                {player.pos}
              </span>
              <div className="h-[1px] w-6 bg-fifa-gold/30 my-1"></div>
              <Flag flag={player.flag} className="w-6 h-4 rounded-sm shadow-sm select-none" />
            </div>

            {/* Player cutout portrait */}
            <div className="absolute right-0 top-6 bottom-24 left-16 z-10 overflow-hidden">
              <ImageWithFallback
                src={player.img}
                alt={player.name}
                label={player.name}
                className="w-full h-full object-cover object-top transition-transform duration-500 scale-100 group-hover:scale-105 filter brightness-95 saturate-110 group-hover:brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/80 via-transparent to-transparent"></div>
            </div>

            {/* Card Footer: Player Name and FUT Stats Block */}
            <div className="relative z-20 w-full flex flex-col items-center gap-3">
              
              {/* Divider lines */}
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-fifa-gold/20 to-transparent"></div>

              {/* Player Name */}
              <h3 className="text-xl font-black text-white uppercase italic tracking-tighter text-center group-hover:text-fifa-gold transition-colors duration-300">
                {player.name}
              </h3>

              {/* FUT Stats Block */}
              <div className="grid grid-cols-6 gap-x-2 gap-y-1 text-center w-full px-2">
                <div>
                  <p className="text-[9px] font-black text-slate-500 uppercase font-mono">PAC</p>
                  <p className="text-xs font-bold text-white font-mono">{player.stats.pac}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-500 uppercase font-mono">SHO</p>
                  <p className="text-xs font-bold text-white font-mono">{player.stats.sho}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-500 uppercase font-mono">PAS</p>
                  <p className="text-xs font-bold text-white font-mono">{player.stats.pas}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-500 uppercase font-mono">DRI</p>
                  <p className="text-xs font-bold text-white font-mono">{player.stats.dri}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-500 uppercase font-mono">DEF</p>
                  <p className="text-xs font-bold text-white font-mono">{player.stats.def}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-500 uppercase font-mono">PHY</p>
                  <p className="text-xs font-bold text-white font-mono">{player.stats.phy}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="mt-16 text-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="px-12 py-4.5 rounded-full border border-fifa-gold/30 hover:border-fifa-gold text-xs font-black tracking-widest uppercase glass-panel hover:glow-gold hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          {showAll ? 'Mostrar Menos Tarjetas' : 'Ver Todos los Jugadores (16)'}
        </button>
      </div>

      {/* Holographic detail modal (AnimatePresence simulation) */}
      <AnimatePresence>
        {selectedPlayer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <div
              className="relative w-full max-w-2xl glass-panel border border-fifa-gold/20 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-8 animate-scale-up"
              style={{ boxShadow: `0 0 50px rgba(255, 215, 0, 0.15)` }}
            >
              {/* Modal Glow Aura */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-fifa-gold/10 blur-[120px] rounded-full pointer-events-none"></div>

              {/* Left side portrait */}
              <div className="relative w-full sm:w-1/2 h-64 sm:h-auto rounded-2xl overflow-hidden border border-white/5 shadow-inner">
                <ImageWithFallback
                  src={selectedPlayer.img}
                  alt={selectedPlayer.name}
                  label={selectedPlayer.name}
                  className="w-full h-full object-cover filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <Flag flag={selectedPlayer.flag} className="w-10 h-7 rounded shadow-md object-cover" />
                  <p className="text-xs font-black uppercase text-slate-300 mt-1 tracking-wider">
                    {selectedPlayer.team}
                  </p>
                </div>
              </div>

              {/* Right side stats/details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-fifa-gold uppercase tracking-widest flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5" /> Ficha Técnica FIFA
                    </span>
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedPlayer(null); }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-xs font-black"
                    >
                      CERRAR [X]
                    </button>
                  </div>

                  <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter mt-4">
                    {selectedPlayer.name}
                  </h3>
                  
                  {/* Meta details */}
                  <div className="grid grid-cols-2 gap-4 mt-6 text-xs py-4 border-y border-white/5">
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Posición FUT</p>
                      <p className="font-bold text-slate-200">{selectedPlayer.pos}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Club actual</p>
                      <p className="font-bold text-slate-200">{selectedPlayer.club}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Edad</p>
                      <p className="font-bold text-slate-200">{selectedPlayer.age} Años</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Edición Torneo</p>
                      <p className="font-bold text-fifa-gold">MUNDIAL 2026</p>
                    </div>
                  </div>

                  {/* FIFA Stats Grid */}
                  <div className="mt-6">
                    <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider mb-4">Atributos Clave</h4>
                    <div className="grid grid-cols-3 gap-4">
                      {Object.entries(selectedPlayer.stats).map(([stat, val]) => (
                        <div key={stat} className="bg-white/5 border border-white/5 rounded-2xl p-3 flex flex-col items-center">
                          <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">{stat}</span>
                          <span className="text-xl font-black text-white mt-1">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom button */}
                <button
                  onClick={() => setSelectedPlayer(null)}
                  className="w-full py-4 mt-8 rounded-xl bg-gradient-to-r from-fifa-gold to-yellow-600 text-black text-xs font-black tracking-widest uppercase hover:glow-gold transition-all"
                >
                  Cerrar Holograma
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
