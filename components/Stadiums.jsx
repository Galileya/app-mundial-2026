import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import Flag from './Flag';
import { STADIUMS_DATA } from '../data/worldCupData';

export default function Stadiums() {
  const [activeFilter, setActiveFilter] = useState('TODOS');

  const filteredStadiums = STADIUMS_DATA.filter((stadium) => {
    if (activeFilter === 'TODOS') return true;
    return stadium.country === activeFilter;
  });

  return (
    <section id="sedes" className="py-24 px-4 max-w-7xl mx-auto relative select-none">
      <div className="absolute top-10 left-10 w-96 h-96 bg-electric-blue/5 blur-[120px] rounded-full -z-10"></div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-black tracking-widest text-fifa-gold uppercase">Ciudades e Infraestructura</span>
          <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Estadios del Mundial</h2>
          <p className="text-slate-400 max-w-xl mt-4 font-light text-base">
            Conoce los 16 templos del fútbol que recibirán a las selecciones en los tres países anfitriones.
          </p>
        </div>

        {/* Country Filter Buttons */}
        <div className="flex items-center gap-2 bg-white/5 p-2 rounded-2xl border border-white/5 self-start md:self-auto scrollbar-none overflow-x-auto">
          {['TODOS', 'EE. UU.', 'México', 'Canadá'].map((country) => (
            <button
              key={country}
              onClick={() => setActiveFilter(country)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === country
                  ? 'bg-electric-blue text-white shadow-md'
                  : 'bg-transparent text-slate-400 hover:text-white'
              }`}
            >
              {country === 'TODOS' ? 'Todos' : country}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredStadiums.map((stadium) => (
          <motion.div
            layout
            key={stadium.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="group glass-panel border border-white/5 hover:border-electric-blue/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-end h-96 relative cursor-pointer"
          >
            {/* Image background */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <ImageWithFallback
                src={stadium.img}
                alt={stadium.name}
                label={stadium.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 brightness-75 group-hover:brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
            </div>

            {/* Top stats pill */}
            <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-wider backdrop-blur-sm flex items-center gap-1.5 text-slate-200">
              <Users className="w-3.5 h-3.5 text-electric-blue" /> Cap: {stadium.capacity.toLocaleString()}
            </div>

            {/* Content area */}
            <div className="relative z-10 p-6 flex flex-col gap-2">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-1">
                <Flag flag={stadium.flag} className="w-5 h-3.5 rounded-sm object-cover select-none" /> {stadium.city}, {stadium.country}
              </span>
              <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter leading-none group-hover:text-fifa-gold transition-colors duration-300">
                {stadium.name}
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed mt-2 line-clamp-2 opacity-85 group-hover:opacity-100 transition-opacity">
                {stadium.details}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
