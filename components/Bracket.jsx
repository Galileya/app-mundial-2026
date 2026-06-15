import { Fragment, useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCcw, Trophy, Award, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import Flag from './Flag';

// Predefined Round of 32 matches
const INITIAL_R32 = [
  { id: 1, home: { name: 'Estados Unidos', flag: '🇺🇸', id: 'usa', rating: 85 }, away: { name: 'Ecuador', flag: '🇪🇨', id: 'ecu', rating: 80 }, winner: null },
  { id: 2, home: { name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', id: 'eng', rating: 89 }, away: { name: 'Japón', flag: '🇯🇵', id: 'jpn', rating: 82 }, winner: null },
  { id: 3, home: { name: 'Argentina', flag: '🇦🇷', id: 'arg', rating: 92 }, away: { name: 'Argelia', flag: '🇩🇿', id: 'alg', rating: 78 }, winner: null },
  { id: 4, home: { name: 'Francia', flag: '🇫🇷', id: 'fra', rating: 91 }, away: { name: 'Senegal', flag: '🇸🇳', id: 'sen', rating: 80 }, winner: null },
  { id: 5, home: { name: 'España', flag: '🇪🇸', id: 'esp', rating: 90 }, away: { name: 'Nigeria', flag: '🇳🇬', id: 'nga', rating: 81 }, winner: null },
  { id: 6, home: { name: 'Alemania', flag: '🇩🇪', id: 'ger', rating: 88 }, away: { name: 'Corea del Sur', flag: '🇰🇷', id: 'kor', rating: 81 }, winner: null },
  { id: 7, home: { name: 'Portugal', flag: '🇵🇹', id: 'por', rating: 89 }, away: { name: 'Camerún', flag: '🇨🇲', id: 'cmr', rating: 79 }, winner: null },
  { id: 8, home: { name: 'Brasil', flag: '🇧🇷', id: 'bra', rating: 91 }, away: { name: 'Egipto', flag: '🇪🇬', id: 'egy', rating: 80 }, winner: null },
  { id: 9, home: { name: 'Italia', flag: '🇮🇹', id: 'ita', rating: 86 }, away: { name: 'Colombia', flag: '🇨🇴', id: 'col', rating: 83 }, winner: null },
  { id: 10, home: { name: 'Bélgica', flag: '🇧🇪', id: 'bel', rating: 88 }, away: { name: 'Marruecos', flag: '🇲🇦', id: 'mar', rating: 84 }, winner: null },
  { id: 11, home: { name: 'México', flag: '🇲🇽', id: 'mex', rating: 82 }, away: { name: 'Suecia', flag: '🇸🇪', id: 'swe', rating: 81 }, winner: null },
  { id: 12, home: { name: 'Canadá', flag: '🇨🇦', id: 'can', rating: 81 }, away: { name: 'Uruguay', flag: '🇺🇾', id: 'uru', rating: 86 }, winner: null },
  { id: 13, home: { name: 'Austria', flag: '🇦🇹', id: 'aut', rating: 83 }, away: { name: 'Croacia', flag: '🇭🇷', id: 'cro', rating: 84 }, winner: null },
  { id: 14, home: { name: 'Turquía', flag: '🇹🇷', id: 'tur', rating: 82 }, away: { name: 'Suiza', flag: '🇨🇭', id: 'sui', rating: 83 }, winner: null },
  { id: 15, home: { name: 'Países Bajos', flag: '🇳🇱', id: 'ned', rating: 88 }, away: { name: 'Dinamarca', flag: '🇩🇰', id: 'den', rating: 83 }, winner: null },
  { id: 16, home: { name: 'Ucrania', flag: '🇺🇦', id: 'ukr', rating: 81 }, away: { name: 'Polonia', flag: '🇵🇱', id: 'pol', rating: 80 }, winner: null },
];

export default function Bracket() {
  const [scale, setScale] = useState(1);
  const [activeStageMobile, setActiveStageMobile] = useState('R32');

  const [bracket, setBracket] = useState({
    r32: INITIAL_R32,
    r16: Array(8).fill(null).map((_, i) => ({ id: i + 1, home: null, away: null, winner: null })),
    qf: Array(4).fill(null).map((_, i) => ({ id: i + 1, home: null, away: null, winner: null })),
    sf: Array(2).fill(null).map((_, i) => ({ id: i + 1, home: null, away: null, winner: null })),
    final: { id: 1, home: null, away: null, winner: null },
    third: { id: 1, home: null, away: null, winner: null },
    champion: null,
  });

  const handleZoom = (type) => {
    if (type === 'in') setScale(prev => Math.min(prev + 0.1, 1.2));
    if (type === 'out') setScale(prev => Math.max(prev - 0.1, 0.45));
    if (type === 'reset') setScale(1);
  };

  const clearSubsequentMatches = (newBracket, stage, matchIdx) => {
    if (stage === 'r32') {
      const r16Idx = Math.floor(matchIdx / 2);
      const isHome = matchIdx % 2 === 0;
      newBracket.r16[r16Idx][isHome ? 'home' : 'away'] = null;
      newBracket.r16[r16Idx].winner = null;
      clearSubsequentMatches(newBracket, 'r16', r16Idx);
    } else if (stage === 'r16') {
      const qfIdx = Math.floor(matchIdx / 2);
      const isHome = matchIdx % 2 === 0;
      newBracket.qf[qfIdx][isHome ? 'home' : 'away'] = null;
      newBracket.qf[qfIdx].winner = null;
      clearSubsequentMatches(newBracket, 'qf', qfIdx);
    } else if (stage === 'qf') {
      const sfIdx = Math.floor(matchIdx / 2);
      const isHome = matchIdx % 2 === 0;
      newBracket.sf[sfIdx][isHome ? 'home' : 'away'] = null;
      newBracket.sf[sfIdx].winner = null;
      clearSubsequentMatches(newBracket, 'sf', sfIdx);
    } else if (stage === 'sf') {
      newBracket.final.home = null;
      newBracket.final.away = null;
      newBracket.final.winner = null;
      newBracket.third.home = null;
      newBracket.third.away = null;
      newBracket.third.winner = null;
      newBracket.champion = null;
    } else if (stage === 'final') {
      newBracket.champion = null;
    }
  };

  const handlePredictWinner = (stage, matchIdx, teamSelected) => {
    if (!teamSelected) return;

    const newBracket = {
      ...bracket,
      r32: [...bracket.r32],
      r16: bracket.r16.map(m => ({ ...m })),
      qf: bracket.qf.map(m => ({ ...m })),
      sf: bracket.sf.map(m => ({ ...m })),
      final: { ...bracket.final },
      third: { ...bracket.third },
    };

    let currentMatch;
    if (stage === 'r32') currentMatch = newBracket.r32[matchIdx];
    if (stage === 'r16') currentMatch = newBracket.r16[matchIdx];
    if (stage === 'qf') currentMatch = newBracket.qf[matchIdx];
    if (stage === 'sf') currentMatch = newBracket.sf[matchIdx];
    if (stage === 'final') currentMatch = newBracket.final;
    if (stage === 'third') currentMatch = newBracket.third;

    currentMatch.winner = teamSelected;

    clearSubsequentMatches(newBracket, stage, matchIdx);

    if (stage === 'r32') {
      const targetIdx = Math.floor(matchIdx / 2);
      const slot = matchIdx % 2 === 0 ? 'home' : 'away';
      newBracket.r16[targetIdx][slot] = teamSelected;
    } else if (stage === 'r16') {
      const targetIdx = Math.floor(matchIdx / 2);
      const slot = matchIdx % 2 === 0 ? 'home' : 'away';
      newBracket.qf[targetIdx][slot] = teamSelected;
    } else if (stage === 'qf') {
      const targetIdx = Math.floor(matchIdx / 2);
      const slot = matchIdx % 2 === 0 ? 'home' : 'away';
      newBracket.sf[targetIdx][slot] = teamSelected;
    } else if (stage === 'sf') {
      const otherTeam = currentMatch.home.id === teamSelected.id ? currentMatch.away : currentMatch.home;
      if (matchIdx === 0) {
        newBracket.final.home = teamSelected;
        newBracket.third.home = otherTeam;
      } else {
        newBracket.final.away = teamSelected;
        newBracket.third.away = otherTeam;
      }
    } else if (stage === 'final') {
      newBracket.champion = teamSelected;
      confetti({
        particleCount: 200,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#0066FF', '#7B2EFF', '#FFD700', '#00FF9D'],
      });
    }

    setBracket(newBracket);
  };

  const renderMatchCard = (match, stage, idx) => {
    const isWinnerHome = match.winner?.id === match.home?.id;
    const isWinnerAway = match.winner?.id === match.away?.id;

    return (
      <div className="relative flex w-full shrink-0 items-center justify-start py-4">
        
        {/* Animated Connecting Lines Overlay */}
        <div className="absolute right-0 top-1/2 w-8 h-[2px] bg-slate-800 -translate-y-1/2 pointer-events-none z-0">
          <div className={`h-full bg-gradient-to-r from-electric-blue to-neon-purple transition-all duration-700 ${match.winner ? 'w-full glow-blue' : 'w-0'}`}></div>
        </div>

        {/* FC / Nike Style Match Box Card */}
        <div className="relative z-10 flex w-full flex-col gap-2 rounded-2xl border border-white/10 bg-gradient-to-b from-[#151a24] to-black p-3 shadow-2xl transition-all duration-300 group select-none hover:border-fifa-gold/40">
          <div className="holographic-sheen"></div>
          
          {/* Home team button */}
          <button
            disabled={!match.home}
            onClick={() => handlePredictWinner(stage, idx, match.home)}
            className={`flex items-center justify-between px-2.5 py-2 rounded-xl transition-all w-full text-left cursor-pointer ${
              match.home ? 'hover:bg-white/5' : 'opacity-40'
            } ${isWinnerHome ? 'bg-fifa-gold/15 text-white border border-fifa-gold/30 font-black' : 'text-slate-300'}`}
          >
            <span className="flex items-center gap-2 text-xs truncate">
              {match.home ? (
                <>
                   <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-black uppercase text-fifa-gold">{match.home.id}</span>
                   <Flag flag={match.home.flag} className="w-5 h-3.5 rounded-sm object-cover shadow-sm select-none" />
                   <span className="truncate tracking-tight font-bold">{match.home.name}</span>
                </>
              ) : (
                <span className="text-slate-600 italic">Por definir...</span>
              )}
            </span>
            {match.home && (
              <span className={`text-[9px] font-bold font-mono ${isWinnerHome ? 'text-fifa-gold' : 'text-slate-500'}`}>
                {match.home.rating}
              </span>
            )}
          </button>

          {/* Away team button */}
          <button
            disabled={!match.away}
            onClick={() => handlePredictWinner(stage, idx, match.away)}
            className={`flex items-center justify-between px-2.5 py-2 rounded-xl transition-all w-full text-left cursor-pointer ${
              match.away ? 'hover:bg-white/5' : 'opacity-40'
            } ${isWinnerAway ? 'bg-fifa-gold/15 text-white border border-fifa-gold/30 font-black' : 'text-slate-300'}`}
          >
            <span className="flex items-center gap-2 text-xs truncate">
              {match.away ? (
                <>
                   <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-black uppercase text-fifa-gold">{match.away.id}</span>
                   <Flag flag={match.away.flag} className="w-5 h-3.5 rounded-sm object-cover shadow-sm select-none" />
                   <span className="truncate tracking-tight font-bold">{match.away.name}</span>
                </>
              ) : (
                <span className="text-slate-600 italic">Por definir...</span>
              )}
            </span>
            {match.away && (
              <span className={`text-[9px] font-bold font-mono ${isWinnerAway ? 'text-fifa-gold' : 'text-slate-500'}`}>
                {match.away.rating}
              </span>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <section id="bracket" className="py-24 px-4 max-w-7xl mx-auto relative select-none overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-electric-blue/5 blur-[160px] rounded-full -z-10"></div>

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-black tracking-widest text-fifa-gold uppercase flex items-center gap-1.5">
            <Sparkles size={14} className="text-fifa-gold" /> Árbol de Eliminación Directa
          </span>
          <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Bracket Eliminatorio Gigante</h2>
          <p className="text-slate-400 max-w-xl mt-4 font-light text-base">
            El camino horizontal hacia la Copa del Mundo. Haz clic en las selecciones para avanzar de ronda.
          </p>
        </div>

        {/* Dashboard control buttons */}
        <div className="flex items-center gap-3 shrink-0 bg-white/5 p-2 rounded-2xl border border-white/5 shadow-2xl">
          <button onClick={() => handleZoom('out')} className="p-2.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white" title="Zoom Out">
            <ZoomOut size={16} />
          </button>
          <button onClick={() => handleZoom('reset')} className="px-3 py-2.5 rounded-xl hover:bg-white/10 text-xs font-black text-slate-300 hover:text-white flex items-center gap-1.5" title="Reset">
            <RotateCcw size={14} /> Reset
          </button>
          <button onClick={() => handleZoom('in')} className="p-2.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white" title="Zoom In">
            <ZoomIn size={16} />
          </button>
        </div>
      </div>

      {/* Mobile Stage Selector Tabs */}
      <div className="flex lg:hidden overflow-x-auto gap-2 pb-6 border-b border-white/5 mb-8">
        {[
          { id: 'R32', name: '16avos' },
          { id: 'R16', name: 'Octavos' },
          { id: 'QF', name: 'Cuartos' },
          { id: 'SF', name: 'Semis' },
          { id: 'FINAL', name: 'Final' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveStageMobile(tab.id)}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase transition-all cursor-pointer ${
              activeStageMobile === tab.id
                ? 'bg-electric-blue text-white shadow-md'
                : 'bg-white/5 text-slate-400'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Champion Podium Box */}
      {bracket.champion && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-12 p-6 glass-panel border-2 border-fifa-gold rounded-3xl max-w-md mx-auto text-center flex flex-col items-center gap-4 glow-gold animate-glow-pulse"
        >
          <Trophy className="w-12 h-12 text-fifa-gold animate-bounce" />
          <div>
            <span className="text-[10px] font-black uppercase text-fifa-gold tracking-widest block">Campeón Oficial 2026</span>
            <h3 className="text-3xl font-black text-white mt-1 uppercase italic tracking-tighter">
              {bracket.champion.id.toUpperCase()} {bracket.champion.name}
            </h3>
          </div>
        </motion.div>
      )}

      {/* Tree container (Navigable horizontally) */}
      <div className="w-full overflow-x-auto pb-10 border border-white/10 rounded-3xl p-4 sm:p-8 bg-[#05070b]/90 shadow-2xl">
        <div
          className="origin-top-left transition-transform duration-300 flex min-w-max items-start gap-8 lg:gap-12"
          style={{ transform: `scale(${scale})` }}
        >
          {/* Round of 32 Column */}
          <div className={`w-64 flex-col justify-around gap-4 ${activeStageMobile !== 'R32' ? 'hidden lg:flex' : 'flex'}`}>
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center mb-2">Dieciseisavos</h4>
            {bracket.r32.map((match, idx) => (
              <Fragment key={match.id}>
                {renderMatchCard(match, 'r32', idx)}
              </Fragment>
            ))}
          </div>

          {/* Round of 16 Column */}
          <div className={`w-64 flex-col justify-around gap-14 ${activeStageMobile !== 'R16' ? 'hidden lg:flex' : 'flex'}`}>
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center mb-2">Octavos</h4>
            {bracket.r16.map((match, idx) => (
              <Fragment key={match.id}>
                {renderMatchCard(match, 'r16', idx)}
              </Fragment>
            ))}
          </div>

          {/* Quarterfinals Column */}
          <div className={`w-64 flex-col justify-around gap-28 ${activeStageMobile !== 'QF' ? 'hidden lg:flex' : 'flex'}`}>
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center mb-2">Cuartos de Final</h4>
            {bracket.qf.map((match, idx) => (
              <Fragment key={match.id}>
                {renderMatchCard(match, 'qf', idx)}
              </Fragment>
            ))}
          </div>

          {/* Semifinals Column */}
          <div className={`w-64 flex-col justify-around gap-56 ${activeStageMobile !== 'SF' ? 'hidden lg:flex' : 'flex'}`}>
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center mb-2">Semifinales</h4>
            {bracket.sf.map((match, idx) => (
              <Fragment key={match.id}>
                {renderMatchCard(match, 'sf', idx)}
              </Fragment>
            ))}
          </div>

          {/* Finals Column (Grand Final / Third Place) */}
          <div className={`w-64 flex-col justify-center gap-16 py-10 ${activeStageMobile !== 'FINAL' ? 'hidden lg:flex' : 'flex'}`}>
            {/* Grand Final Box */}
            <div className="flex flex-col gap-2">
              <h4 className="text-[10px] font-black text-fifa-gold uppercase tracking-widest text-center flex items-center justify-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-fifa-gold animate-pulse" /> Gran Final
              </h4>
              {renderMatchCard(bracket.final, 'final', 0)}
            </div>

            {/* Third Place Box */}
            <div className="flex flex-col gap-2 opacity-80">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center flex items-center justify-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-slate-400" /> Tercer Puesto
              </h4>
              {renderMatchCard(bracket.third, 'third', 0)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
