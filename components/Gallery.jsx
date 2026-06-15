import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

const GALLERY_IMAGES = [
  { id: 1, title: 'Celebración Histórica', category: 'Pasión', url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop', span: 'md:col-span-4 md:row-span-2' },
  { id: 2, title: 'Entrenamientos en Vancouver', category: 'Preparativos', url: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=600&auto=format&fit=crop', span: 'md:col-span-4 md:row-span-1' },
  { id: 3, title: 'Hinchada unida por el Fútbol', category: 'Hinchas', url: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=600&auto=format&fit=crop', span: 'md:col-span-4 md:row-span-1' },
  { id: 4, title: 'El Trofeo Más Anhelado', category: 'FIFA Gold', url: 'https://images.unsplash.com/photo-1504156806580-67243c98363e?q=80&w=600&auto=format&fit=crop', span: 'md:col-span-5 md:row-span-1' },
  { id: 5, title: 'Acción y Goles de Leyenda', category: 'En la cancha', url: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=600&auto=format&fit=crop', span: 'md:col-span-7 md:row-span-1' },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto relative select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-blue/5 blur-[150px] rounded-full -z-10"></div>

      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-xs font-black tracking-widest text-fifa-gold uppercase">Galería Oficial</span>
        <h2 className="text-4xl md:text-5xl font-black uppercase mt-2 tracking-tight">Imágenes del Torneo</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-4 font-light text-base">
          Un repaso visual por los momentos más memorables de la historia mundialista, entrenamientos y la fiesta de las sedes.
        </p>
      </div>

      {/* Masonry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[220px]">
        {GALLERY_IMAGES.map((img, idx) => (
          <motion.div
            key={img.id}
            whileHover={{ scale: 1.015 }}
            onClick={() => openLightbox(idx)}
            className={`glass-panel border border-white/5 hover:border-fifa-gold/30 rounded-3xl overflow-hidden relative cursor-pointer group shadow-2xl ${img.span}`}
          >
            {/* Image */}
            <ImageWithFallback
              src={img.url}
              alt={img.title}
              label={img.category}
              className="w-full h-full object-cover filter brightness-75 group-hover:brightness-90 group-hover:scale-105 transition-all duration-500"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
            
            {/* Content top tag */}
            <div className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-[9px] font-black uppercase tracking-widest text-slate-300">
              {img.category}
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-6 left-6 z-10">
              <h3 className="text-lg font-black text-white uppercase tracking-tight group-hover:text-fifa-gold transition-colors">
                {img.title}
              </h3>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mt-1">
                FIFA WORLD CUP 2026
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal Slider */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Nav Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 p-3 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Slider Center Image */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[80vh] flex flex-col gap-4 items-center justify-center px-4"
            >
              <ImageWithFallback
                src={GALLERY_IMAGES[lightboxIndex].url}
                alt={GALLERY_IMAGES[lightboxIndex].title}
                className="max-w-full max-h-[70vh] rounded-3xl object-contain border border-white/10 shadow-2xl"
                fallbackClassName="h-[60vh] w-[80vw] max-w-4xl rounded-3xl border border-white/10 shadow-2xl"
              />
              <div className="text-center mt-2">
                <span className="text-xs text-fifa-gold font-bold uppercase tracking-widest block">
                  {GALLERY_IMAGES[lightboxIndex].category}
                </span>
                <h4 className="text-xl font-black text-white uppercase tracking-tight mt-1">
                  {GALLERY_IMAGES[lightboxIndex].title}
                </h4>
              </div>
            </motion.div>

            <button
              onClick={nextImage}
              className="absolute right-4 p-3 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
