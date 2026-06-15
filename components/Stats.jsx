import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, MapPin, Globe, Tv } from 'lucide-react';

function AnimateNumber({ value, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const node = nodeRef.current;
    if (node) {
      observer.observe(node);
    }

    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = parseFloat(value);
    if (isNaN(end)) return;

    const startTime = performance.now();

    const updateNumber = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      if (elapsedTime < duration) {
        const progress = elapsedTime / duration;
        // Ease out quadratic
        const easeProgress = progress * (2 - progress);
        const currentCount = start + easeProgress * (end - start);
        setCount(currentCount);
        requestAnimationFrame(updateNumber);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateNumber);
  }, [isVisible, value, duration]);

  // Format decimal values or display integer
  const displayValue = Number.isInteger(parseFloat(value))
    ? Math.round(count).toLocaleString()
    : count.toFixed(1);

  return (
    <span ref={nodeRef} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const statList = [
    { label: 'Selecciones', value: 48, suffix: '', icon: Users, color: 'text-electric-blue', bgGlow: 'rgba(0,102,255,0.1)' },
    { label: 'Partidos', value: 104, suffix: '', icon: Calendar, color: 'text-neon-purple', bgGlow: 'rgba(123,46,255,0.1)' },
    { label: 'Ciudades Sede', value: 16, suffix: '', icon: MapPin, color: 'text-fifa-gold', bgGlow: 'rgba(255,215,0,0.1)' },
    { label: 'Países Anfitriones', value: 3, suffix: '', icon: Globe, color: 'text-bright-green', bgGlow: 'rgba(0,255,157,0.1)' },
    { label: 'Espectadores', value: 6.2, suffix: 'B+', icon: Tv, color: 'text-red-500', bgGlow: 'rgba(239,68,68,0.1)' },
  ];

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto relative overflow-hidden select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-blue/5 blur-[150px] rounded-full -z-10"></div>
      
      <div className="text-center mb-16">
        <span className="text-xs font-black tracking-widest text-electric-blue uppercase">Estadísticas Clave</span>
        <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">El Mundial de los Récords</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-4 font-light text-base">
          Cifras sin precedentes que consagran al torneo de 2026 como el evento deportivo más colosal jamás organizado.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
        {statList.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between text-center relative overflow-hidden border border-white/5 shadow-2xl col-span-1 group"
              style={{
                boxShadow: `0 10px 30px -15px ${stat.bgGlow}`,
              }}
            >
              {/* Radial gradient background aura */}
              <div
                className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ backgroundColor: stat.bgGlow }}
              ></div>

              {/* Icon Container */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:border-white/20 transition-all duration-300 transform group-hover:scale-110 mb-6">
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>

              {/* Incremental Number */}
              <div className="text-4xl sm:text-5xl font-black tracking-tighter text-white">
                <AnimateNumber value={stat.value} suffix={stat.suffix} />
              </div>

              {/* Label */}
              <div className="text-xs sm:text-sm font-black uppercase tracking-widest text-slate-400 mt-4 group-hover:text-white transition-colors duration-300">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
