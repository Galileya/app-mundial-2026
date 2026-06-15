import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, MapPin, Search } from 'lucide-react';
import Flag from './Flag';

export default function Calendar({ matches = [], predictions = {}, onPredictChange }) {
  const [selectedGroup, setSelectedGroup] = useState('TODOS');
  const [statusFilter, setStatusFilter] = useState('TODOS');
  const [searchQuery, setSearchQuery] = useState('');

  const groups = ['TODOS', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
  const statuses = ['TODOS', 'PRÓXIMO', 'EN VIVO', 'FINALIZADO'];

  // Filter matches based on group, status and search query
  const filteredMatches = matches.filter((match) => {
    const matchesGroup = selectedGroup === 'TODOS' || match.group === selectedGroup;
    const matchesStatus =
      statusFilter === 'TODOS' || match.state.toUpperCase() === statusFilter;
    const matchesSearch =
      match.home?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.away?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.stadium.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.city.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesGroup && matchesStatus && matchesSearch;
  });

  return (
    <section id="calendar" className="py-24 px-4 bg-bg-space/10 relative select-none">
      <div className="absolute top-0 left-0 w-full h-full hologram-grid opacity-5 pointer-events-none"></div>

      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-xs font-black tracking-widest text-fifa-gold uppercase">Calendario Oficial</span>
        <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Partidos del Mundial</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-4 font-light text-base">
          Calendario oficial de partidos. Introduce tus predicciones en las casillas para actualizar las tablas en tiempo real.
        </p>
      </div>

      {/* Filters Board */}
      <div className="glass-panel border border-white/5 rounded-3xl p-6 max-w-4xl mx-auto mb-12 shadow-2xl flex flex-col gap-6">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar por selección, estadio o ciudad..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-xs font-medium text-white placeholder-slate-500 focus:outline-none focus:border-electric-blue/50 focus:bg-white/10 transition-all"
          />
        </div>

        {/* Group Filters */}
        <div className="flex flex-col gap-2">
          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Filtrar por Grupo</span>
          <div className="flex flex-wrap gap-2">
            {groups.map((group) => (
              <button
                key={group}
                onClick={() => setSelectedGroup(group)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider transition-all cursor-pointer ${
                  selectedGroup === group
                    ? 'bg-electric-blue text-white shadow-lg shadow-electric-blue/20'
                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {group === 'TODOS' ? 'TODOS' : `GRUPO ${group}`}
              </button>
            ))}
          </div>
        </div>

        {/* Status Filters */}
        <div className="flex flex-col gap-2">
          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Filtrar por Estado</span>
          <div className="flex gap-2">
            {statuses.map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black tracking-wider transition-all cursor-pointer ${
                  statusFilter === st
                    ? 'bg-fifa-gold text-black font-black shadow-lg shadow-fifa-gold/20'
                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Matches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMatches.slice(0, 48).map((match) => {
          const pred = predictions[match.id] || { home: '', away: '' };
          const isFinished = match.state === 'Finalizado';
          const displayHome = match.realScore ? match.realScore.home : pred.home;
          const displayAway = match.realScore ? match.realScore.away : pred.away;

          let badgeColor = 'bg-slate-700 text-slate-300';
          if (match.state.toUpperCase() === 'EN VIVO') badgeColor = 'bg-bright-green/10 text-bright-green border border-bright-green/20';
          if (match.state.toUpperCase() === 'FINALIZADO') badgeColor = 'bg-white/5 text-slate-400 border border-white/5';

          return (
            <motion.div
              layout
              key={match.id}
              className={`glass-panel border border-white/5 rounded-3xl p-6 flex flex-col justify-between gap-4 shadow-xl hover:border-electric-blue/30 transition-all duration-300 relative overflow-hidden group ${
                match.state.toUpperCase() === 'EN VIVO' ? 'glow-green border-bright-green/20' : ''
              }`}
            >
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1 text-fifa-gold">
                  <CalendarIcon className="w-3.5 h-3.5" /> {match.date} • {match.time}
                </span>
                
                <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black tracking-widest ${badgeColor}`}>
                  {match.state}
                </span>
              </div>

              {/* Match main area (Teams and Official Score Display) */}
              <div className="flex items-center justify-between gap-4 py-2">
                {/* Home Team */}
                <div className="flex-1 flex items-center justify-end gap-3 text-right">
                  <span className="font-bold text-sm sm:text-base text-white tracking-tight line-clamp-1 group-hover:text-electric-blue transition-colors">
                    {match.home?.name}
                  </span>
                  <Flag flag={match.home?.flag} className="w-10 h-7 rounded shadow-md object-cover select-none shrink-0" />
                </div>

                {/* Score Indicator Box (Inputs) */}
                <div className="flex items-center justify-center shrink-0 min-w-[90px]">
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min="0"
                      disabled={isFinished}
                      value={displayHome}
                      onChange={(e) => onPredictChange && onPredictChange(match.id, 'home', e.target.value)}
                      className={`w-9 h-9 rounded-lg bg-white/5 border text-center font-mono font-black text-sm text-white focus:outline-none transition-all ${
                        isFinished ? 'border-white/5 opacity-80 cursor-not-allowed text-slate-400' : 'border-white/10 focus:border-electric-blue/50 hover:border-white/20'
                      }`}
                      placeholder="-"
                    />
                    <span className="text-slate-500 font-bold text-xs">:</span>
                    <input
                      type="number"
                      min="0"
                      disabled={isFinished}
                      value={displayAway}
                      onChange={(e) => onPredictChange && onPredictChange(match.id, 'away', e.target.value)}
                      className={`w-9 h-9 rounded-lg bg-white/5 border text-center font-mono font-black text-sm text-white focus:outline-none transition-all ${
                        isFinished ? 'border-white/5 opacity-80 cursor-not-allowed text-slate-400' : 'border-white/10 focus:border-electric-blue/50 hover:border-white/20'
                      }`}
                      placeholder="-"
                    />
                  </div>
                </div>

                {/* Away Team */}
                <div className="flex-1 flex items-center justify-start gap-3 text-left">
                  <Flag flag={match.away?.flag} className="w-10 h-7 rounded shadow-md object-cover select-none shrink-0" />
                  <span className="font-bold text-sm sm:text-base text-white tracking-tight line-clamp-1 group-hover:text-electric-blue transition-colors">
                    {match.away?.name}
                  </span>
                </div>
              </div>

              {/* Match bottom bar (Stadium and City) */}
              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500">
                <span className="flex items-center gap-1 font-medium">
                  <MapPin className="w-3 h-3 text-electric-blue" /> {match.stadium}, {match.city}
                </span>
                <span className="font-black text-neon-purple uppercase tracking-wider">
                  Grupo {match.group}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Load More Pagination Note */}
      {filteredMatches.length > 24 && (
        <div className="mt-12 text-center text-xs font-semibold text-slate-400 bg-white/5 py-4 rounded-2xl max-w-md mx-auto border border-white/5">
          Mostrando los primeros 24 partidos de fase de grupos. Filtra por grupo para ver el fixture completo.
        </div>
      )}
    </section>
  );
}
