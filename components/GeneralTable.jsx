import { useState } from 'react';
import { Search, ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';
import Flag from './Flag';

export default function GeneralTable({ groupStandings = {} }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'pts', direction: 'descending' });

  // Consolidate all 48 teams from group stages into a single flat array
  const allTeams = Object.values(groupStandings).flat();

  const handleSort = (key) => {
    let direction = 'descending';
    if (sortConfig.key === key && sortConfig.direction === 'descending') {
      direction = 'ascending';
    }
    setSortConfig({ key, direction });
  };

  const sortedTeams = [...allTeams].sort((a, b) => {
    let valA = a[sortConfig.key];
    let valB = b[sortConfig.key];

    // Handle string names differently
    if (typeof valA === 'string') {
      return sortConfig.direction === 'ascending'
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    }

    // Numbers sort
    if (valA < valB) return sortConfig.direction === 'ascending' ? -1 : 1;
    if (valA > valB) return sortConfig.direction === 'ascending' ? 1 : -1;
    return 0;
  });

  const filteredTeams = sortedTeams.filter((team) =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return <ArrowUpDown className="w-3.5 h-3.5 ml-1 text-slate-500 inline" />;
    return sortConfig.direction === 'ascending' 
      ? <ChevronUp className="w-3.5 h-3.5 ml-1 text-electric-blue inline" />
      : <ChevronDown className="w-3.5 h-3.5 ml-1 text-electric-blue inline" />;
  };

  return (
    <section id="tabla-general" className="py-24 px-4 max-w-7xl mx-auto relative select-none">
      <div className="absolute top-10 left-10 w-96 h-96 bg-neon-purple/5 blur-[120px] rounded-full -z-10"></div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-black tracking-widest text-electric-blue uppercase">Clasificación General</span>
          <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Posiciones del Torneo</h2>
          <p className="text-slate-400 max-w-xl mt-4 font-light text-base">
            Tabla general consolidada de rendimiento deportivo para las 48 selecciones clasificadas.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80 shrink-0">
          <input
            type="text"
            placeholder="Buscar por selección..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl glass-panel border border-white/10 text-white text-xs outline-none focus:border-electric-blue"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Standings Table Card */}
      <div className="glass-panel border border-white/5 rounded-3xl p-6 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto max-h-[500px] scrollbar-thin">
          <table className="w-full text-left text-xs border-collapse relative">
            <thead className="sticky top-0 bg-bg-dark z-10 border-b border-white/10 text-slate-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3.5 pl-4 cursor-pointer" onClick={() => handleSort('name')}>
                  Selección {renderSortIcon('name')}
                </th>
                <th className="py-3.5 text-center cursor-pointer" onClick={() => handleSort('group')}>
                  Grupo {renderSortIcon('group')}
                </th>
                <th className="py-3.5 text-center cursor-pointer" onClick={() => handleSort('pj')}>
                  PJ {renderSortIcon('pj')}
                </th>
                <th className="py-3.5 text-center cursor-pointer" onClick={() => handleSort('pg')}>
                  PG {renderSortIcon('pg')}
                </th>
                <th className="py-3.5 text-center cursor-pointer" onClick={() => handleSort('pe')}>
                  PE {renderSortIcon('pe')}
                </th>
                <th className="py-3.5 text-center cursor-pointer" onClick={() => handleSort('pp')}>
                  PP {renderSortIcon('pp')}
                </th>
                <th className="py-3.5 text-center cursor-pointer" onClick={() => handleSort('gf')}>
                  GF {renderSortIcon('gf')}
                </th>
                <th className="py-3.5 text-center cursor-pointer" onClick={() => handleSort('gc')}>
                  GC {renderSortIcon('gc')}
                </th>
                <th className="py-3.5 text-center cursor-pointer" onClick={() => handleSort('dg')}>
                  DG {renderSortIcon('dg')}
                </th>
                <th className="py-3.5 text-center cursor-pointer text-white font-black" onClick={() => handleSort('pts')}>
                  PTS {renderSortIcon('pts')}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTeams.map((team, idx) => (
                <tr key={team.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-3.5 pl-4 flex items-center gap-3">
                    <span className="text-slate-500 font-bold w-4">#{idx + 1}</span>
                    <Flag flag={team.flag} className="w-5 h-3.5 rounded-sm shadow-sm object-cover select-none" />
                    <span className="font-bold text-white tracking-tight leading-none">{team.name}</span>
                  </td>
                  <td className="py-3.5 text-center text-slate-300 font-bold uppercase">{team.group}</td>
                  <td className="py-3.5 text-center text-slate-300">{team.pj}</td>
                  <td className="py-3.5 text-center text-slate-400">{team.pg}</td>
                  <td className="py-3.5 text-center text-slate-400">{team.pe}</td>
                  <td className="py-3.5 text-center text-slate-400">{team.pp}</td>
                  <td className="py-3.5 text-center text-slate-400">{team.gf}</td>
                  <td className="py-3.5 text-center text-slate-400">{team.gc}</td>
                  <td className={`py-3.5 text-center font-bold ${team.dg > 0 ? 'text-bright-green' : team.dg < 0 ? 'text-red-500' : 'text-slate-400'}`}>
                    {team.dg > 0 ? `+${team.dg}` : team.dg}
                  </td>
                  <td className="py-3.5 text-center font-black text-electric-blue text-sm">{team.pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
