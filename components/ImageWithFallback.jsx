import { useState } from 'react';

export default function ImageWithFallback({ src, alt, className = '', fallbackClassName = '', label, children }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-slate-950 ${fallbackClassName || className}`}
        role="img"
        aria-label={alt}
      >
        {/* World Cup Trophy fallback background */}
        <img
          src="/images/hero-trophy-broadcast.png"
          alt="Mundial 2026"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.25] contrast-[1.1] saturate-[0.8] blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(214,169,73,0.12),transparent_70%)]"></div>

        <div className="relative z-10 px-5 text-center">
          <div className="mx-auto mb-3 h-10 w-10 rounded-full border border-amber-400/30 bg-amber-400/10 flex items-center justify-center text-sm">
            🏆
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.24em] text-amber-100/90 drop-shadow-md">
            {label || alt || 'Mundial 2026'}
          </span>
        </div>
        {children}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
