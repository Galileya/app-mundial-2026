import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

const TARGET_DATE = new Date('2026-06-11T18:00:00').getTime();

function calculateTimeLeft() {
    const now = new Date().getTime();
    const difference = TARGET_DATE - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      completed: false,
    };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeWidgets = [
    { label: 'Días', value: timeLeft.days, color: 'border-electric-blue/40 text-electric-blue text-glow-blue' },
    { label: 'Horas', value: timeLeft.hours, color: 'border-neon-purple/40 text-neon-purple text-glow-purple' },
    { label: 'Minutos', value: timeLeft.minutes, color: 'border-fifa-gold/40 text-fifa-gold text-glow-gold' },
    { label: 'Segundos', value: timeLeft.seconds, color: 'border-bright-green/40 text-bright-green text-glow-green' },
  ];

  return (
    <section className="relative py-16 px-4 bg-bg-space/40 overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 hologram-grid opacity-10 pointer-events-none"></div>
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Section title */}
        <div className="flex items-center gap-2 mb-6">
          <Flame className="w-5 h-5 text-fifa-gold animate-pulse" />
          <span className="text-xs font-black tracking-widest text-fifa-gold uppercase">
            Cuenta Regresiva Oficial
          </span>
        </div>
        
        <h2 className="text-3xl sm:text-4xl font-black uppercase text-center tracking-tight mb-12 select-none">
          El Camino a la Gloria Empieza En:
        </h2>

        {/* Counter grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl">
          {timeWidgets.map((widget, idx) => (
            <motion.div
              key={widget.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`glass-panel border-2 ${widget.color.split(' ')[0]} rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden group shadow-lg`}
            >
              {/* Backlight reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              
              {/* Number display */}
              <span className={`text-5xl sm:text-7xl font-black font-mono tracking-tighter ${widget.color.split(' ').slice(1).join(' ')} filter drop-shadow-[0_0_12px_currentColor]`}>
                {String(widget.value).padStart(2, '0')}
              </span>
              
              {/* Metric label */}
              <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-slate-400 mt-4">
                {widget.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Stadium opening match label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center text-sm font-bold text-slate-400 max-w-md px-6 py-3 rounded-full border border-white/5 glass-panel"
        >
          ⚽ Partido Inaugural: <span className="text-white">Estadio Azteca, Ciudad de México</span>
        </motion.div>
      </div>
    </section>
  );
}
