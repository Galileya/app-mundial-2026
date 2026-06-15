import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users } from 'lucide-react';
import { STADIUMS_DATA } from '../data/worldCupData';

// Approximate coordinate mapping on an 800x500 viewport representing North America
const MAP_HOTSPOTS = [
  { id: 'vancouver', name: 'Vancouver', x: 120, y: 120, stadiumId: 'bcplace' },
  { id: 'seattle', name: 'Seattle', x: 130, y: 150, stadiumId: 'lumen' },
  { id: 'sanfrancisco', name: 'San Francisco', x: 80, y: 220, stadiumId: 'levis' },
  { id: 'losangeles', name: 'Los Ángeles', x: 100, y: 270, stadiumId: 'sofi' },
  { id: 'guadalajara', name: 'Guadalajara', x: 230, y: 410, stadiumId: 'akron' },
  { id: 'mexicocity', name: 'Ciudad de México', x: 260, y: 440, stadiumId: 'azteca' },
  { id: 'monterrey', name: 'Monterrey', x: 270, y: 370, stadiumId: 'bbva' },
  { id: 'houston', name: 'Houston', x: 330, y: 360, stadiumId: 'nrg' },
  { id: 'dallas', name: 'Dallas', x: 330, y: 320, stadiumId: 'att' },
  { id: 'kansascity', name: 'Kansas City', x: 380, y: 250, stadiumId: 'arrowhead' },
  { id: 'atlanta', name: 'Atlanta', x: 470, y: 310, stadiumId: 'mercedes' },
  { id: 'miami', name: 'Miami', x: 530, y: 390, stadiumId: 'hardrock' },
  { id: 'toronto', name: 'Toronto', x: 520, y: 180, stadiumId: 'bmo' },
  { id: 'boston', name: 'Boston', x: 600, y: 170, stadiumId: 'gillette' },
  { id: 'newyork', name: 'Nueva York', x: 580, y: 200, stadiumId: 'metlife' },
  { id: 'philadelphia', name: 'Filadelfia', x: 560, y: 220, stadiumId: 'lincoln' },
];

export default function InteractiveMap() {
  const [activeHost, setActiveHost] = useState(null);

  // Retrieve full stadium details from database
  const getStadiumDetails = (stadiumId) => {
    return STADIUMS_DATA.find((s) => s.id === stadiumId) || null;
  };

  const activeStadium = activeHost ? getStadiumDetails(activeHost.stadiumId) : null;

  return (
    <section id="mapa-interactivo" className="py-24 px-4 bg-bg-space/40 relative select-none border-y border-white/5 overflow-hidden">
      <div className="absolute inset-0 hologram-grid opacity-10 pointer-events-none"></div>
      
      {/* Title */}
      <div className="text-center mb-16">
        <span className="text-xs font-black tracking-widest text-bright-green uppercase">Mapa de Sedes</span>
        <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Mapa Interactivo 2026</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-4 font-light text-base">
          Explora la distribución geográfica de los estadios sede en Estados Unidos, Canadá y México. Pasa el cursor para ver detalles.
        </p>
      </div>

      <div className="max-w-5xl mx-auto relative flex flex-col items-center">
        {/* SVG Map Container */}
        <div className="w-full aspect-[8/5] min-h-[300px] glass-panel border border-white/5 rounded-3xl p-4 sm:p-8 relative overflow-hidden bg-black/40 shadow-2xl">
          
          {/* Neon digital grid mesh background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.08)_0%,transparent_70%)] pointer-events-none"></div>
          
          {/* Map background image */}
          <img
            src="/imagenes/mapa_norteamerica.png"
            alt="Mapa de Norteamérica"
            className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none mix-blend-lighten"
          />

          {/* Stylized background contour lines */}
          <svg
            viewBox="0 0 800 500"
            className="w-full h-full opacity-30 pointer-events-none stroke-white/10 stroke-[1.5px] fill-transparent"
          >
            {/* Draw abstract connecting paths between cities representing host lines */}
            <path
              d="M120,120 L130,150 L80,220 L100,270 L230,410 L260,440 M270,370 L330,360 L330,320 L380,250 L470,310 M530,390 L470,310 L560,220 L580,200 L600,170 L520,180 L380,250"
              strokeDasharray="4 4"
              className="stroke-electric-blue/30"
            />
            {/* Outline Canada/USA border */}
            <path d="M100,110 L550,150" strokeWidth="0.5" className="stroke-white/5" />
            {/* Outline USA/Mexico border */}
            <path d="M90,300 L270,360" strokeWidth="0.5" className="stroke-white/5" />
          </svg>

          {/* Interactive Hotspots */}
          {MAP_HOTSPOTS.map((hotspot) => {
            const isActive = activeHost?.id === hotspot.id;

            return (
              <button
                key={hotspot.id}
                onMouseEnter={() => setActiveHost(hotspot)}
                onMouseLeave={() => setActiveHost(null)}
                onClick={() => setActiveHost(hotspot)}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group outline-none"
                style={{
                  left: `${(hotspot.x / 800) * 100}%`,
                  top: `${(hotspot.y / 500) * 100}%`,
                }}
              >
                {/* Ring highlight animation */}
                <div
                  className={`w-5 h-5 rounded-full absolute -top-1.5 -left-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping ${
                    isActive ? 'bg-bright-green' : 'bg-electric-blue'
                  }`}
                ></div>
                
                {/* Core dot marker */}
                <div
                  className={`w-2.5 h-2.5 rounded-full border border-black shadow-lg transition-all duration-300 transform group-hover:scale-125 ${
                    isActive ? 'bg-bright-green glow-green' : 'bg-electric-blue glow-blue'
                  }`}
                ></div>
                
                {/* Label (Visible on hover or active) */}
                <span className="hidden sm:inline-block absolute left-4 top-1/2 -translate-y-1/2 bg-black/80 backdrop-blur-sm px-2 py-0.5 rounded-md border border-white/5 text-[9px] font-black uppercase text-slate-300 tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {hotspot.name}
                </span>
              </button>
            );
          })}

          {/* Dynamic Tooltip Detail Overlay (AnimatePresence simulation) */}
          <AnimatePresence>
            {activeStadium && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-6 right-6 w-80 glass-panel border border-white/10 rounded-2xl p-4 shadow-2xl z-30 pointer-events-none"
              >
                <div className="flex gap-4">
                  {/* Thumbnail */}
                  <img
                    src={activeStadium.img}
                    alt={activeStadium.name}
                    className="w-20 h-20 rounded-xl object-cover border border-white/10"
                  />
                  {/* Info details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        {activeStadium.flag} {activeStadium.city}
                      </span>
                      <h4 className="text-sm font-black text-white uppercase tracking-tight mt-0.5">
                        {activeStadium.name}
                      </h4>
                    </div>
                    
                    <div className="flex items-center justify-between text-[10px] text-slate-300 mt-2">
                      <span className="flex items-center gap-1 text-fifa-gold font-bold">
                        <Users className="w-3 h-3" /> Cap: {activeStadium.capacity.toLocaleString()}
                      </span>
                      <span className="text-bright-green font-black">SEDE 2026</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Legend indicators */}
        <div className="flex items-center gap-6 mt-6 text-xs text-slate-400 font-bold uppercase tracking-wider">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-electric-blue"></span> Sedes EE. UU. / Canadá
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-bright-green"></span> Sede Seleccionada
          </span>
        </div>
      </div>
    </section>
  );
}
