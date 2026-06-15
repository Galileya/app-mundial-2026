import { motion } from 'framer-motion';
import { CalendarDays, ChevronDown, Compass, Play, Trophy } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[720px] w-full items-center overflow-hidden bg-[#07090d] pt-24 text-white sm:min-h-[760px] lg:min-h-screen"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_35%,rgba(214,169,73,0.18),transparent_30%),radial-gradient(circle_at_18%_20%,rgba(37,99,235,0.16),transparent_28%),linear-gradient(180deg,#0a0d13_0%,#07090d_58%,#050608_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050608] to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-20 pt-8 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
        <div className="relative z-20 w-full min-w-0 max-w-[342px] sm:max-w-2xl">
          <motion.div
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: 'spring' }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 shadow-2xl backdrop-blur"
          >
            <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-slate-200">
              USA <span className="text-white/25">/</span> CAN <span className="text-white/25">/</span> MEX
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="mb-4 text-xs font-black uppercase tracking-[0.32em] text-[#d6a949]">
              Copa Mundial 2026
            </p>
            <h1 className="max-w-3xl text-5xl font-black uppercase leading-[0.9] tracking-normal text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.92)] sm:text-7xl lg:text-8xl">
              La fiesta global del futbol
            </h1>
          </motion.div>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-6 min-w-0 max-w-[342px] text-base leading-8 text-slate-100 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] sm:max-w-xl sm:text-lg"
          >
            48 selecciones, tres paises anfitriones y una ruta interactiva para seguir grupos,
            estadios, figuras y fase final con una experiencia clara, premium y lista para explorar.
          </motion.p>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <a
              href="#bracket"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#d6a949] px-7 py-4 text-xs font-black uppercase tracking-[0.18em] text-[#0b0d12] shadow-xl shadow-amber-900/20 transition hover:bg-[#f0c766]"
            >
              <Trophy className="h-4 w-4" /> Ver bracket
            </a>
            <a
              href="#estrellas"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.06] px-7 py-4 text-xs font-black uppercase tracking-[0.18em] text-white transition hover:bg-white/[0.12]"
            >
              <Play className="h-4 w-4 text-[#d6a949]" /> Estrellas
            </a>
            <a
              href="#sedes"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.06] px-7 py-4 text-xs font-black uppercase tracking-[0.18em] text-white transition hover:bg-white/[0.12]"
            >
              <Compass className="h-4 w-4 text-blue-300" /> Sedes
            </a>
          </motion.div>

          <div className="mt-10 grid w-full min-w-0 max-w-[342px] grid-cols-3 overflow-hidden rounded-lg border border-white/10 bg-white/[0.05] sm:max-w-xl">
            {[
              ['48', 'Selecciones'],
              ['104', 'Partidos'],
              ['16', 'Sedes'],
            ].map(([value, label]) => (
              <div key={label} className="border-r border-white/10 px-4 py-4 last:border-r-0">
                <div className="text-2xl font-black text-white">{value}</div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative min-h-[340px] overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/40 sm:min-h-[440px] lg:min-h-[560px]"
        >
          <img
            src="/images/hero-trophy-broadcast.png"
            alt="Trofeo dorado frente a estadio mundialista"
            className="absolute inset-0 h-full w-full object-cover brightness-110 contrast-110 saturate-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07090d]/10 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-4 border-t border-white/10 bg-black/35 px-5 py-4 backdrop-blur-md">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d6a949]">Partido inaugural</p>
              <p className="mt-1 text-sm font-bold text-white">Estadio Azteca - 11 Jun</p>
            </div>
            <CalendarDays className="h-5 w-5 text-white/80" />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-slate-400">
        <span className="text-[9px] font-black uppercase tracking-[0.24em]">Desliza para explorar</span>
        <ChevronDown className="h-5 w-5 text-[#d6a949]" />
      </div>
    </section>
  );
}
