
import Flag from './Flag';

export default function Fixture({ groupStandings = {} }) {
  const groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

  return (
    <section id="fixture" className="py-24 px-4 bg-bg-space/20 relative select-none border-y border-white/5">
      <div className="absolute top-0 left-0 w-full h-full hologram-grid opacity-5 pointer-events-none"></div>
      
      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-xs font-black tracking-widest text-electric-blue uppercase">Fase de Grupos</span>
        <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Tabla de Posiciones</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-4 font-light text-base">
          Tablas actualizadas en tiempo real basadas en tus predicciones. Clasifican los 2 mejores de cada grupo y los 8 mejores terceros.
        </p>
      </div>

      {/* Grid of Groups */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {groups.map((groupChar) => {
          const teams = groupStandings[groupChar] || [];

          return (
            <div
              key={groupChar}
              className="glass-panel border border-white/5 rounded-3xl p-6 shadow-2xl relative overflow-hidden group hover:border-electric-blue/20 transition-all duration-300"
            >
              {/* Subtle top decoration */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-electric-blue to-neon-purple opacity-70"></div>
              
              {/* Group Name */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-black text-white tracking-tight italic">
                  GRUPO <span className="text-fifa-gold">{groupChar}</span>
                </h3>
                <span className="text-[10px] font-black text-slate-400 tracking-wider flex items-center gap-1">
                  En Vivo <div className="w-1.5 h-1.5 rounded-full bg-bright-green animate-ping"></div>
                </span>
              </div>

              {/* Standings Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-500 font-bold">
                      <th className="py-2.5">Pos / Selecc.</th>
                      <th className="py-2.5 text-center">PJ</th>
                      <th className="py-2.5 text-center">DG</th>
                      <th className="py-2.5 text-center font-black text-white">PTS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teams.map((team, idx) => {
                      // Styling based on qualification zone
                      let zoneClass = 'border-l-2 border-transparent';
                      if (idx < 2) {
                        zoneClass = 'border-l-2 border-bright-green'; // Automatic qualification
                      } else if (idx === 2) {
                        zoneClass = 'border-l-2 border-electric-blue'; // Best third candidate
                      }

                      return (
                        <tr
                          key={team.id}
                          className={`border-b border-white/5 hover:bg-white/5 transition-colors ${zoneClass}`}
                        >
                          <td className="py-3 flex items-center gap-2 pl-2">
                            <span className={`text-[10px] font-black ${idx < 2 ? 'text-bright-green' : 'text-slate-500'}`}>
                              {idx + 1}
                            </span>
                            <Flag flag={team.flag} className="w-5 h-3.5 rounded-sm shadow-sm object-cover select-none" />
                            <span className="font-bold text-white tracking-tight leading-none group-hover:text-electric-blue">
                              {team.name}
                            </span>
                          </td>
                          <td className="py-3 text-center text-slate-300 font-medium">{team.pj}</td>
                          <td className={`py-3 text-center font-semibold ${team.dg > 0 ? 'text-bright-green' : team.dg < 0 ? 'text-red-500' : 'text-slate-400'}`}>
                            {team.dg > 0 ? `+${team.dg}` : team.dg}
                          </td>
                          <td className="py-3 text-center font-black text-white text-sm">{team.pts}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Zone legends footer */}
              <div className="flex gap-4 mt-4 pt-3 border-t border-white/5 text-[9px] text-slate-500 font-bold uppercase">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-bright-green rounded-full"></span> 16avos
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-electric-blue rounded-full"></span> Zona 3ºs
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
