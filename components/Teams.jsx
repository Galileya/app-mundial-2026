import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Globe, Shield } from 'lucide-react';
import Flag from './Flag';

const TEAMS_DATABASE = [
  // Group A
  { id: 'usa', name: 'Estados Unidos', flag: '🇺🇸', ranking: 11, group: 'A', continent: 'CONCACAF' },
  { id: 'col', name: 'Colombia', flag: '🇨🇴', ranking: 12, group: 'A', continent: 'CONMEBOL' },
  { id: 'cmr', name: 'Camerún', flag: '🇨🇲', ranking: 49, group: 'A', continent: 'CAF' },
  { id: 'uzb', name: 'Uzbekistán', flag: '🇺🇿', ranking: 64, group: 'A', continent: 'AFC' },
  // Group B
  { id: 'eng', name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', ranking: 4, group: 'B', continent: 'UEFA' },
  { id: 'ecu', name: 'Ecuador', flag: '🇪🇨', ranking: 30, group: 'B', continent: 'CONMEBOL' },
  { id: 'mar', name: 'Marruecos', flag: '🇲🇦', ranking: 13, group: 'B', continent: 'CAF' },
  { id: 'irq', name: 'Irak', flag: '🇮🇶', ranking: 58, group: 'B', continent: 'AFC' },
  // Group C
  { id: 'arg', name: 'Argentina', flag: '🇦🇷', ranking: 1, group: 'C', continent: 'CONMEBOL' },
  { id: 'swe', name: 'Suecia', flag: '🇸🇪', ranking: 28, group: 'C', continent: 'UEFA' },
  { id: 'egy', name: 'Egipto', flag: '🇪🇬', ranking: 36, group: 'C', continent: 'CAF' },
  { id: 'jam', name: 'Jamaica', flag: '🇯🇲', ranking: 55, group: 'C', continent: 'CONCACAF' },
  // Group D
  { id: 'fra', name: 'Francia', flag: '🇫🇷', ranking: 2, group: 'D', continent: 'UEFA' },
  { id: 'uru', name: 'Uruguay', flag: '🇺🇾', ranking: 14, group: 'D', continent: 'CONMEBOL' },
  { id: 'alg', name: 'Argelia', flag: '🇩🇿', ranking: 43, group: 'D', continent: 'CAF' },
  { id: 'qat', name: 'Qatar', flag: '🇶🇦', ranking: 37, group: 'D', continent: 'AFC' },
  // Group E
  { id: 'esp', name: 'España', flag: '🇪🇸', ranking: 3, group: 'E', continent: 'UEFA' },
  { id: 'cro', name: 'Croacia', flag: '🇭🇷', ranking: 10, group: 'E', continent: 'UEFA' },
  { id: 'civ', name: 'Costa de Marfil', flag: '🇨🇮', ranking: 38, group: 'E', continent: 'CAF' },
  { id: 'ksa', name: 'Arabia Saudita', flag: '🇸🇦', ranking: 56, group: 'E', continent: 'AFC' },
  // Group F
  { id: 'ger', name: 'Alemania', flag: '🇩🇪', ranking: 16, group: 'F', continent: 'UEFA' },
  { id: 'sui', name: 'Suiza', flag: '🇨🇭', ranking: 19, group: 'F', continent: 'UEFA' },
  { id: 'nga', name: 'Nigeria', flag: '🇳🇬', ranking: 29, group: 'F', continent: 'CAF' },
  { id: 'jpn', name: 'Japón', flag: '🇯🇵', ranking: 18, group: 'F', continent: 'AFC' },
  // Group G
  { id: 'por', name: 'Portugal', flag: '🇵🇹', ranking: 8, group: 'G', continent: 'UEFA' },
  { id: 'den', name: 'Dinamarca', flag: '🇩🇰', ranking: 21, group: 'G', continent: 'UEFA' },
  { id: 'sen', name: 'Senegal', flag: '🇸🇳', ranking: 17, group: 'G', continent: 'CAF' },
  { id: 'aus', name: 'Australia', flag: '🇦🇺', ranking: 23, group: 'G', continent: 'AFC' },
  // Group H
  { id: 'bra', name: 'Brasil', flag: '🇧🇷', ranking: 5, group: 'H', continent: 'CONMEBOL' },
  { id: 'ned', name: 'Países Bajos', flag: '🇳🇱', ranking: 7, group: 'H', continent: 'UEFA' },
  { id: 'gha', name: 'Ghana', flag: '🇬🇭', ranking: 60, group: 'H', continent: 'CAF' },
  { id: 'kor', name: 'Corea del Sur', flag: '🇰🇷', ranking: 22, group: 'H', continent: 'AFC' },
  // Group I
  { id: 'ita', name: 'Italia', flag: '🇮🇹', ranking: 9, group: 'I', continent: 'UEFA' },
  { id: 'ukr', name: 'Ucrania', flag: '🇺🇦', ranking: 25, group: 'I', continent: 'UEFA' },
  { id: 'mli', name: 'Mali', flag: '🇲🇱', ranking: 45, group: 'I', continent: 'CAF' },
  { id: 'pan', name: 'Panamá', flag: '🇵🇦', ranking: 41, group: 'I', continent: 'CONCACAF' },
  // Group J
  { id: 'bel', name: 'Bélgica', flag: '🇧🇪', ranking: 6, group: 'J', continent: 'UEFA' },
  { id: 'pol', name: 'Polonia', flag: '🇵🇱', ranking: 26, group: 'J', continent: 'UEFA' },
  { id: 'crc', name: 'Costa Rica', flag: '🇨🇷', ranking: 52, group: 'J', continent: 'CONCACAF' },
  { id: 'tun', name: 'Túnez', flag: '🇹🇳', ranking: 27, group: 'J', continent: 'CAF' },
  // Group K
  { id: 'mex', name: 'México', flag: '🇲🇽', ranking: 15, group: 'K', continent: 'CONCACAF' },
  { id: 'aut', name: 'Austria', flag: '🇦🇹', ranking: 20, group: 'K', continent: 'UEFA' },
  { id: 'ven', name: 'Venezuela', flag: '🇻🇪', ranking: 54, group: 'K', continent: 'CONMEBOL' },
  { id: 'nzl', name: 'Nueva Zelanda', flag: '🇳🇿', ranking: 101, group: 'K', continent: 'OFC' },
  // Group L
  { id: 'can', name: 'Canadá', flag: '🇨🇦', ranking: 40, group: 'L', continent: 'CONCACAF' },
  { id: 'tur', name: 'Turquía', flag: '🇹🇷', ranking: 35, group: 'L', continent: 'UEFA' },
  { id: 'par', name: 'Paraguay', flag: '🇵🇾', ranking: 56, group: 'L', continent: 'CONMEBOL' },
  { id: 'hon', name: 'Honduras', flag: '🇭🇳', ranking: 75, group: 'L', continent: 'CONCACAF' },
];

export default function Teams() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeContinent, setActiveContinent] = useState('TODOS');

  const continents = ['TODOS', 'UEFA', 'CONMEBOL', 'CONCACAF', 'CAF', 'AFC', 'OFC'];

  const filteredTeams = TEAMS_DATABASE.filter((team) => {
    const matchesSearch =
      team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.group.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesContinent = activeContinent === 'TODOS' || team.continent === activeContinent;
    return matchesSearch && matchesContinent;
  });

  return (
    <section id="equipos" className="py-24 px-4 max-w-7xl mx-auto relative select-none">
      {/* Background neon grid aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/5 blur-[150px] rounded-full -z-10"></div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-black tracking-widest text-electric-blue uppercase">Explorar Naciones</span>
          <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Equipos Participantes</h2>
          <p className="text-slate-400 max-w-xl mt-4 font-light text-base">
            Descubre las 48 selecciones clasificadas que se disputarán la gloria mundial en Norteamérica.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Buscar por equipo o grupo..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl glass-panel border border-white/10 focus:border-electric-blue/50 text-white text-sm outline-none transition-all placeholder-slate-500 shadow-lg"
          />
          <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Continent Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-6 scrollbar-none border-b border-white/5 mb-8">
        {continents.map((continent) => (
          <button
            key={continent}
            onClick={() => setActiveContinent(continent)}
            className={`px-6 py-3 rounded-full text-xs font-black tracking-wider uppercase transition-all duration-300 whitespace-nowrap cursor-pointer ${
              activeContinent === continent
                ? 'bg-gradient-to-r from-electric-blue to-neon-purple text-white glow-blue shadow-lg'
                : 'bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {continent}
          </button>
        ))}
      </div>

      {/* Grid of Teams */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredTeams.map((team) => (
            <motion.div
              layout
              key={team.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-panel rounded-3xl p-5 border border-white/5 hover:border-electric-blue/40 shadow-xl flex flex-col items-center justify-between text-center relative group"
            >
              {/* Backglow element */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>

              {/* Group tag top-right */}
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-lg bg-white/5 border border-white/5 text-[9px] font-black text-slate-400 group-hover:text-fifa-gold transition-colors">
                GRUPO {team.group}
              </div>

              <Flag
                flag={team.flag}
                className="w-20 h-14 rounded-lg shadow-md mt-4 select-none object-cover transition-transform duration-300 group-hover:scale-110"
              />

              {/* Team Name */}
              <div className="mt-4">
                <h3 className="text-sm font-bold text-white tracking-tight line-clamp-1">
                  {team.name}
                </h3>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mt-0.5">
                  {team.continent}
                </span>
              </div>

              <div className="w-full mt-4 pt-3 border-t border-white/5 flex items-center justify-center text-[10px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-fifa-gold" /> Rank: #{team.ranking}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredTeams.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <Globe className="w-12 h-12 text-slate-500 mx-auto mb-4 animate-spin-slow" />
          <p className="text-slate-400 font-medium">No se encontraron selecciones clasificadas.</p>
        </motion.div>
      )}
    </section>
  );
}
