import { useMemo, useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import Stats from './components/Stats';
import StarPlayers from './components/StarPlayers';
import Teams from './components/Teams';
import Fixture from './components/Fixture';
import Calendar from './components/Calendar';
import Bracket from './components/Bracket';
import Stadiums from './components/Stadiums';
import InteractiveMap from './components/InteractiveMap';
import TopScorers from './components/TopScorers';
import GeneralTable from './components/GeneralTable';
import News from './components/News';
import Gallery from './components/Gallery';
import { Trophy, Heart } from 'lucide-react';
import { TEAMS_DATABASE } from './data/worldCupData';

// English to team ID mapping for openfootball JSON
const englishToIdMap = {
  'mexico': 'mex',
  'south africa': 'zaf',
  'south korea': 'kor',
  'czech republic': 'cze',
  'czechia': 'cze',
  'canada': 'can',
  'bosnia & herzegovina': 'bih',
  'bosnia and herzegovina': 'bih',
  'qatar': 'qat',
  'switzerland': 'sui',
  'brazil': 'bra',
  'morocco': 'mar',
  'haiti': 'hti',
  'scotland': 'sco',
  'usa': 'usa',
  'united states': 'usa',
  'paraguay': 'pry',
  'australia': 'aus',
  'turkey': 'tur',
  'türkiye': 'tur',
  'germany': 'ger',
  'curaçao': 'cuw',
  'curacao': 'cuw',
  'ivory coast': 'civ',
  "côte d'ivoire": 'civ',
  'ecuador': 'ecu',
  'netherlands': 'nld',
  'japan': 'jpn',
  'sweden': 'swe',
  'tunisia': 'tun',
  'belgium': 'bel',
  'egypt': 'egy',
  'iran': 'irn',
  'new zealand': 'nzl',
  'spain': 'esp',
  'cape verde': 'cpv',
  'saudi arabia': 'sau',
  'uruguay': 'ury',
  'france': 'fra',
  'senegal': 'sen',
  'iraq': 'irq',
  'norway': 'nor',
  'argentina': 'arg',
  'algeria': 'dza',
  'austria': 'aut',
  'jordan': 'jor',
  'portugal': 'prt',
  'dr congo': 'cod',
  'uzbekistan': 'uzb',
  'colombia': 'col',
  'england': 'eng',
  'croatia': 'hrv',
  'ghana': 'gha',
  'panama': 'pan'
};

// Generates the round-robin match fixtures for all 12 groups (Local Fallback)
const generateGroupMatches = (teams) => {
  const matches = [];
  const groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
  let matchId = 1;

  groups.forEach((groupChar) => {
    const groupTeams = teams.filter((t) => t.group === groupChar);
    if (groupTeams.length < 4) return;

    // Standard round-robin pairings
    const pairings = [
      { homeIdx: 0, awayIdx: 1, dateOffset: 0, time: '18:00', stadium: 'Estadio Azteca', city: 'Ciudad de México' },
      { homeIdx: 2, awayIdx: 3, dateOffset: 1, time: '13:00', stadium: 'MetLife Stadium', city: 'Nueva York' },
      { homeIdx: 0, awayIdx: 2, dateOffset: 4, time: '16:00', stadium: 'Mercedes-Benz Stadium', city: 'Atlanta' },
      { homeIdx: 1, awayIdx: 3, dateOffset: 4, time: '20:00', stadium: 'SoFi Stadium', city: 'Los Ángeles' },
      { homeIdx: 3, awayIdx: 0, dateOffset: 8, time: '17:00', stadium: 'Hard Rock Stadium', city: 'Miami' },
      { homeIdx: 1, awayIdx: 2, dateOffset: 8, time: '20:00', stadium: 'BC Place', city: 'Vancouver' },
    ];

    pairings.forEach((p, idx) => {
      const home = groupTeams[p.homeIdx];
      const away = groupTeams[p.awayIdx];
      const groupOffset = groupChar.charCodeAt(0) - 65; // A=0, B=1, etc.
      const dateNum = 11 + Math.floor(groupOffset / 2) + p.dateOffset;

      const isSpainVsCapeVerde = home.id === 'esp' && away.id === 'cpv';
      matches.push({
        id: matchId++,
        group: groupChar,
        home,
        away,
        date: isSpainVsCapeVerde ? '15 Jun' : `${dateNum} Jun`,
        time: isSpainVsCapeVerde ? '12:00' : p.time,
        stadium: p.stadium,
        city: p.city,
        state: isSpainVsCapeVerde ? 'En Vivo' : 'Próximo',
      });
    });
  });

  return matches;
};

export default function App() {
  const [matches, setMatches] = useState(() => generateGroupMatches(TEAMS_DATABASE));
  const [predictions, setPredictions] = useState(() => {
    const saved = localStorage.getItem('mundial-2026-predictions');
    return saved ? JSON.parse(saved) : {};
  });

  // Fetch real matches and finished scores from API
  useEffect(() => {
    fetch('https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json')
      .then((r) => r.json())
      .then((data) => {
        const parsedMatches = [];
        const apiPredictions = {};
        
        data.matches.forEach((m, idx) => {
          if (!m.round || !m.round.toLowerCase().includes('matchday')) return;
          
          const t1Id = englishToIdMap[m.team1.toLowerCase()];
          const t2Id = englishToIdMap[m.team2.toLowerCase()];
          
          const homeTeam = TEAMS_DATABASE.find((t) => t.id === t1Id);
          const awayTeam = TEAMS_DATABASE.find((t) => t.id === t2Id);
          
          if (homeTeam && awayTeam) {
            const hasRealScore = m.score && m.score.ft;
            const realScore = hasRealScore ? { home: String(m.score.ft[0]), away: String(m.score.ft[1]) } : null;
            
            // YYYY-MM-DD to "DD Mes"
            const dateParts = m.date.split('-');
            const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
            const dateStr = dateParts.length === 3 ? `${parseInt(dateParts[2])} ${months[parseInt(dateParts[1]) - 1]}` : m.date;
            
            const timeStr = m.time ? m.time.split(' ')[0] : '18:00';
            const matchId = idx + 1;
            
            const isSpainVsCapeVerde = homeTeam.id === 'esp' && awayTeam.id === 'cpv';
            parsedMatches.push({
              id: matchId,
              group: homeTeam.group,
              home: homeTeam,
              away: awayTeam,
              date: isSpainVsCapeVerde ? '15 Jun' : dateStr,
              time: isSpainVsCapeVerde ? '12:00' : timeStr,
              stadium: m.stadium || 'Estadio del Mundial',
              city: m.city || 'Ciudad sede',
              state: isSpainVsCapeVerde ? 'En Vivo' : (hasRealScore ? 'Finalizado' : 'Próximo'),
              realScore: isSpainVsCapeVerde ? { home: '2', away: '1' } : realScore
            });
            
            if (hasRealScore) {
              apiPredictions[matchId] = realScore;
            }
          }
        });
        
        if (parsedMatches.length > 0) {
          setMatches(parsedMatches);
          setPredictions((prev) => {
            const merged = { ...prev, ...apiPredictions };
            localStorage.setItem('mundial-2026-predictions', JSON.stringify(merged));
            return merged;
          });
        }
      })
      .catch((err) => {
        console.error('Error fetching real matches:', err);
      });
  }, []);

  // Calculate standings dynamically when predictions change
  const groupStandings = useMemo(() => {
    const standings = {};
    const groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

    groups.forEach((groupChar) => {
      const groupTeams = TEAMS_DATABASE.filter((t) => t.group === groupChar);
      
      // Initialize standings stats
      const teamStats = groupTeams.map((team) => ({
        ...team,
        pj: 0,
        pg: 0,
        pe: 0,
        pp: 0,
        gf: 0,
        gc: 0,
        dg: 0,
        pts: 0,
      }));

      // Find all matches in this group
      const groupMatches = matches.filter((m) => m.group === groupChar);

      groupMatches.forEach((match) => {
        const pred = predictions[match.id];
        if (!pred) return;

        const homeScore = parseInt(pred.home);
        const awayScore = parseInt(pred.away);

        if (isNaN(homeScore) || isNaN(awayScore)) return;

        const homeStat = teamStats.find((t) => t.id === match.home.id);
        const awayStat = teamStats.find((t) => t.id === match.away.id);

        if (homeStat && awayStat) {
          homeStat.pj += 1;
          awayStat.pj += 1;

          homeStat.gf += homeScore;
          homeStat.gc += awayScore;
          awayStat.gf += awayScore;
          awayStat.gc += homeScore;

          if (homeScore > awayScore) {
            homeStat.pts += 3;
            homeStat.pg += 1;
            awayStat.pp += 1;
          } else if (homeScore < awayScore) {
            awayStat.pts += 3;
            awayStat.pg += 1;
            homeStat.pp += 1;
          } else {
            homeStat.pts += 1;
            awayStat.pts += 1;
            homeStat.pe += 1;
            awayStat.pe += 1;
          }
        }
      });

      // Recalculate goal difference and sort
      teamStats.forEach((t) => {
        t.dg = t.gf - t.gc;
      });

      teamStats.sort((a, b) => {
        if (b.pts !== a.pts) return b.pts - a.pts;
        if (b.dg !== a.dg) return b.dg - a.dg;
        if (b.gf !== a.gf) return b.gf - a.gf;
        return a.ranking - b.ranking; // Lower ranking is better seed
      });

      standings[groupChar] = teamStats;
    });

    return standings;
  }, [matches, predictions]);

  const handlePredictChange = (matchId, team, value) => {
    const updated = {
      ...predictions,
      [matchId]: {
        ...predictions[matchId],
        [team]: value,
      },
    };
    setPredictions(updated);
    localStorage.setItem('mundial-2026-predictions', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen relative flex flex-col justify-between overflow-x-hidden">
      {/* Background radial atmosphere */}
      <div className="absolute top-0 left-0 right-0 h-[60vh] bg-gradient-to-b from-electric-blue/10 via-neon-purple/5 to-transparent pointer-events-none -z-20"></div>
      
      {/* Header and Nav */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="flex-1">
        <Hero />
        <Countdown />
        <Stats />
        <StarPlayers />
        <Teams />
        <Fixture groupStandings={groupStandings} />
        <Calendar
          matches={matches}
          predictions={predictions}
          onPredictChange={handlePredictChange}
        />
        <Bracket />
        <Stadiums />
        <InteractiveMap />
        <TopScorers />
        <GeneralTable groupStandings={groupStandings} />
        <News />
        <Gallery />
      </main>

      {/* Footer */}
      <footer className="glass-panel border-t border-white/10 py-16 px-4 bg-bg-dark relative overflow-hidden select-none">
        <div className="absolute inset-0 hologram-grid opacity-[0.03] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
          
          {/* Logo & Brand Info */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Trophy className="w-8 h-8 text-fifa-gold" />
              <span className="text-xl font-black italic tracking-widest text-white">
                FIFA<span className="text-fifa-gold">26</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 font-light leading-relaxed max-w-sm mt-2">
              La landing page interactiva definitiva de la Copa Mundial 2026. Simula posiciones de grupos, sigue estadios, vota ganadores y experimenta el deporte rey como nunca antes.
            </p>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 mt-4 uppercase">
              Hecho con <Heart className="w-3 h-3 text-red-500 fill-red-500" /> para fanáticos del fútbol
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs font-black uppercase text-white tracking-widest">Navegación</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-400">
              <a href="#inicio" className="hover:text-electric-blue transition-colors">Inicio</a>
              <a href="#estrellas" className="hover:text-electric-blue transition-colors">Estrellas</a>
              <a href="#equipos" className="hover:text-electric-blue transition-colors">Equipos</a>
              <a href="#fixture" className="hover:text-electric-blue transition-colors">Fixture</a>
              <a href="#bracket" className="hover:text-electric-blue transition-colors">Bracket</a>
              <a href="#sedes" className="hover:text-electric-blue transition-colors">Sedes</a>
            </div>
          </div>

          {/* Newsletter subscription */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="text-xs font-black uppercase text-white tracking-widest">Suscríbete al Boletín</h4>
            <p className="text-xs text-slate-400 font-light">Recibe primicias oficiales y alertas de boletos directamente en tu correo.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('¡Te has suscrito con éxito!'); }} className="flex gap-2 mt-2 w-full">
              <input
                type="email"
                required
                placeholder="Ingresa tu correo..."
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-electric-blue transition-all"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-electric-blue hover:bg-neon-purple text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 font-bold uppercase tracking-widest">
          <p>© 2026 FIFA World Cup Landing Project. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#inicio" className="hover:text-slate-300">Términos</a>
            <a href="#inicio" className="hover:text-slate-300">Privacidad</a>
            <a href="#inicio" className="hover:text-slate-300">Soporte</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
