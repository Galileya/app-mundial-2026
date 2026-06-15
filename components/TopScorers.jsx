import { Award } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import Flag from './Flag';

const SCORERS_DATA = [
  { rank: 1, name: 'Kylian Mbappé', team: 'Francia', flag: '🇫🇷', goals: 8, assists: 2, matches: 7, mins: 620, img: '/imagenes/jugadores/mbappe.png' },
  { rank: 2, name: 'Erling Haaland', team: 'Noruega', flag: '🇳🇴', goals: 7, assists: 1, matches: 5, mins: 450, img: '/imagenes/jugadores/haaland.png' },
  { rank: 3, name: 'Lionel Messi', team: 'Argentina', flag: '🇦🇷', goals: 6, assists: 4, matches: 7, mins: 650, img: '/imagenes/jugadores/messi.png' },
  { rank: 4, name: 'Jude Bellingham', team: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', goals: 5, assists: 3, matches: 6, mins: 540, img: '/imagenes/jugadores/bellingham.png' },
  { rank: 5, name: 'Vinicius Jr', team: 'Brasil', flag: '🇧🇷', goals: 5, assists: 2, matches: 6, mins: 520, img: '/imagenes/jugadores/vinicius.png' },
  { rank: 6, name: 'Lamine Yamal', team: 'España', flag: '🇪🇸', goals: 4, assists: 4, matches: 7, mins: 590, img: '/imagenes/jugadores/lamine.jpg' },
  { rank: 7, name: 'Harry Kane', team: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', goals: 4, assists: 2, matches: 6, mins: 510, img: '/imagenes/jugadores/harry-kane.avif' },
  { rank: 8, name: 'Julián Álvarez', team: 'Argentina', flag: '🇦🇷', goals: 4, assists: 1, matches: 7, mins: 480, img: '/imagenes/jugadores/julian alvarez.jfif' },
];

export default function TopScorers() {
  const topThree = SCORERS_DATA.slice(0, 3);
  const runnersUp = SCORERS_DATA.slice(3);

  return (
    <section id="goleadores" className="py-24 px-4 max-w-7xl mx-auto relative select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-blue/5 blur-[150px] rounded-full -z-10"></div>
      
      {/* Title */}
      <div className="text-center mb-16">
        <span className="text-xs font-black tracking-widest text-fifa-gold uppercase">Estadísticas Individuales</span>
        <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Tabla de Goleadores</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-4 font-light text-base">
          Los atacantes más letales de la competición y su carrera por la Bota de Oro oficial de la FIFA.
        </p>
      </div>

      {/* Podium Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-4xl mx-auto mb-16 px-4">
        {/* Rank 2 */}
        <div className="order-2 md:order-1 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full border-4 border-slate-400 overflow-hidden shadow-2xl relative">
            <ImageWithFallback src={topThree[1].img} alt={topThree[1].name} label={topThree[1].name} className="w-full h-full object-cover" />
            <div className="absolute top-0 right-0 bg-slate-400 text-black text-xs font-black w-6 h-6 rounded-full flex items-center justify-center">2</div>
          </div>
          <div className="glass-panel border-t-2 border-slate-400 rounded-3xl p-6 text-center w-full mt-4 flex flex-col gap-1 shadow-xl">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
              <Flag flag={topThree[1].flag} className="w-5 h-3.5 rounded-sm object-cover" /> {topThree[1].team}
            </span>
            <h4 className="font-bold text-white text-lg">{topThree[1].name}</h4>
            <div className="mt-2 text-2xl font-black text-slate-300">{topThree[1].goals} Goles</div>
          </div>
        </div>

        {/* Rank 1 (Center Golden Podium) */}
        <div className="order-1 md:order-2 flex flex-col items-center scale-105 z-10">
          <div className="w-28 h-28 rounded-full border-4 border-fifa-gold overflow-hidden shadow-2xl relative glow-gold animate-glow-pulse">
            <ImageWithFallback src={topThree[0].img} alt={topThree[0].name} label={topThree[0].name} className="w-full h-full object-cover" />
            <div className="absolute top-0 right-0 bg-fifa-gold text-black text-xs font-black w-7 h-7 rounded-full flex items-center justify-center shadow-lg">1</div>
          </div>
          <div className="glass-panel border-2 border-fifa-gold rounded-3xl p-8 text-center w-full mt-4 flex flex-col gap-1 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-fifa-gold/5 pointer-events-none"></div>
            <span className="text-[10px] font-black text-fifa-gold uppercase tracking-widest flex items-center justify-center gap-1"><Award size={12} /> Bota de Oro</span>
            <h4 className="font-black text-white text-xl uppercase tracking-tight">{topThree[0].name}</h4>
            <span className="text-[10px] font-bold text-slate-400 flex items-center justify-center gap-1.5">
              <Flag flag={topThree[0].flag} className="w-5 h-3.5 rounded-sm object-cover" /> {topThree[0].team}
            </span>
            <div className="mt-3 text-3xl font-black text-fifa-gold filter drop-shadow-[0_0_8px_rgba(255,215,0,0.4)]">{topThree[0].goals} Goles</div>
          </div>
        </div>

        {/* Rank 3 */}
        <div className="order-3 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full border-4 border-amber-600 overflow-hidden shadow-2xl relative">
            <ImageWithFallback src={topThree[2].img} alt={topThree[2].name} label={topThree[2].name} className="w-full h-full object-cover" />
            <div className="absolute top-0 right-0 bg-amber-600 text-black text-xs font-black w-6 h-6 rounded-full flex items-center justify-center">3</div>
          </div>
          <div className="glass-panel border-t-2 border-amber-600 rounded-3xl p-6 text-center w-full mt-4 flex flex-col gap-1 shadow-xl">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
              <Flag flag={topThree[2].flag} className="w-5 h-3.5 rounded-sm object-cover" /> {topThree[2].team}
            </span>
            <h4 className="font-bold text-white text-lg">{topThree[2].name}</h4>
            <div className="mt-2 text-2xl font-black text-slate-400">{topThree[2].goals} Goles</div>
          </div>
        </div>
      </div>

      {/* Leaderboard Table List */}
      <div className="glass-panel border border-white/5 rounded-3xl p-6 max-w-4xl mx-auto shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-3 pl-4">Posición</th>
                <th className="py-3">Jugador</th>
                <th className="py-3 text-center">Partidos</th>
                <th className="py-3 text-center">Asistencias</th>
                <th className="py-3 text-center">Minutos</th>
                <th className="py-3 text-center text-white font-black">Goles</th>
              </tr>
            </thead>
            <tbody>
              {runnersUp.map((player) => (
                <tr key={player.name} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 pl-4 font-bold text-slate-500">#{player.rank}</td>
                  <td className="py-4 flex items-center gap-2">
                    <Flag flag={player.flag} className="w-6 h-4 rounded-sm shadow-sm object-cover select-none" />
                    <div>
                      <p className="font-bold text-white tracking-tight">{player.name}</p>
                      <p className="text-[9px] text-slate-500 uppercase tracking-widest">{player.team}</p>
                    </div>
                  </td>
                  <td className="py-4 text-center text-slate-300 font-medium">{player.matches}</td>
                  <td className="py-4 text-center text-slate-300 font-medium">{player.assists}</td>
                  <td className="py-4 text-center text-slate-400">{player.mins}'</td>
                  <td className="py-4 text-center font-black text-fifa-gold text-sm">{player.goals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
