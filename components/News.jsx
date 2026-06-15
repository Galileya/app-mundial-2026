import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

const NEWS_DATA = [
  { id: 1, category: 'Tecnología', title: 'FIFA revela balones inteligentes con microchips para el Mundial 2026', date: '01 Jun 2026', img: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=600&auto=format&fit=crop', summary: 'El balón oficial incorporará tecnología inercial de alta precisión para medir fueras de juego milimétricos en microsegundos y enviar alertas en tiempo real al VAR.' },
  { id: 2, category: 'Estadios', title: 'El Estadio Azteca completa su remodelación histórica', date: '30 May 2026', img: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop', summary: 'El coloso de Santa Úrsula estrena un sistema de iluminación inteligente LED y palcos premium de lujo para acoger el partido inaugural del torneo deportivo más grande.' },
  { id: 3, category: 'Selección', title: 'Argentina confirma lista oficial y confirma la presencia de Messi', date: '28 May 2026', img: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=600&auto=format&fit=crop', summary: 'El actual campeón mundial buscará revalidar la corona con Lionel Messi a la cabeza de una joven pero experimentada camada de jugadores de talla mundial.' },
  { id: 4, category: 'Logística', title: 'Rutas de viaje inteligentes y visas Express para hinchas', date: '25 May 2026', img: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=600&auto=format&fit=crop', summary: 'Los gobiernos de EE. UU., Canadá y México coordinan un visado express digital unificado y vuelos de interconexión directa para facilitar los traslados de los fans.' },
];

export default function News() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section id="noticias" className="py-24 px-4 max-w-7xl mx-auto relative select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-blue/5 blur-[150px] rounded-full -z-10"></div>

      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-xs font-black tracking-widest text-neon-purple uppercase">Noticias Oficiales</span>
        <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Centro de Noticias</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-4 font-light text-base">
          Mantente al día con las últimas novedades, preparativos y anuncios oficiales rumbo al silbatazo inicial.
        </p>
      </div>

      {/* Asymmetrical grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Large featured news */}
        <motion.div
          whileHover={{ y: -8 }}
          className="glass-panel border border-white/5 hover:border-electric-blue/30 rounded-3xl overflow-hidden shadow-2xl md:col-span-7 flex flex-col justify-between cursor-pointer group"
          onClick={() => setActiveArticle(NEWS_DATA[0])}
        >
          <div className="relative h-80 overflow-hidden">
            <ImageWithFallback src={NEWS_DATA[0].img} alt={NEWS_DATA[0].title} label="Noticia" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent"></div>
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-electric-blue text-white text-[9px] font-black tracking-widest uppercase shadow-lg glow-blue">
              {NEWS_DATA[0].category}
            </span>
          </div>
          <div className="p-8 flex-1 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2">
                <Calendar size={12} /> {NEWS_DATA[0].date}
              </span>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight group-hover:text-electric-blue transition-colors duration-300">
                {NEWS_DATA[0].title}
              </h3>
              <p className="text-sm text-slate-400 font-light mt-3 leading-relaxed">
                {NEWS_DATA[0].summary}
              </p>
            </div>
            <span className="text-xs font-black text-electric-blue uppercase tracking-widest flex items-center gap-1.5 mt-4 group-hover:translate-x-2 transition-transform">
              Leer Más <ArrowRight size={14} />
            </span>
          </div>
        </motion.div>

        {/* Column of 3 smaller news */}
        <div className="md:col-span-5 flex flex-col gap-6">
          {NEWS_DATA.slice(1).map((article) => (
            <motion.div
              key={article.id}
              whileHover={{ x: 6 }}
              className="glass-panel border border-white/5 hover:border-neon-purple/30 rounded-3xl p-4 flex gap-4 cursor-pointer group"
              onClick={() => setActiveArticle(article)}
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 relative">
                <ImageWithFallback src={article.img} alt={article.title} label={article.category} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/20"></div>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] font-black tracking-widest uppercase text-neon-purple">
                    {article.category}
                  </span>
                  <h4 className="text-sm font-bold text-white uppercase tracking-tight leading-snug mt-2 line-clamp-2 group-hover:text-neon-purple transition-colors">
                    {article.title}
                  </h4>
                </div>
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Calendar size={10} /> {article.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Article Detail Reader Modal (AnimatePresence simulation) */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div
            className="relative w-full max-w-xl glass-panel border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 animate-scale-up"
            style={{ boxShadow: `0 0 50px rgba(123, 46, 255, 0.2)` }}
          >
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
              <span className="px-3 py-1 rounded bg-electric-blue text-white text-[9px] font-black tracking-widest uppercase flex items-center gap-1.5">
                <Tag size={10} /> {activeArticle.category}
              </span>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-1 text-slate-500 hover:text-white transition-colors font-black text-xs"
              >
                CERRAR [X]
              </button>
            </div>
            
            <ImageWithFallback src={activeArticle.img} alt={activeArticle.title} label={activeArticle.category} className="w-full h-48 rounded-2xl object-cover mb-6 border border-white/10" />
            
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <Calendar size={12} /> {activeArticle.date}
            </span>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight leading-snug">
              {activeArticle.title}
            </h3>
            
            <p className="text-sm text-slate-300 font-light mt-4 leading-relaxed">
              {activeArticle.summary}
            </p>
            
            <button
              onClick={() => setActiveArticle(null)}
              className="w-full py-4 mt-8 rounded-xl bg-gradient-to-r from-electric-blue to-neon-purple text-white text-xs font-black tracking-widest uppercase hover:glow-purple transition-all"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
