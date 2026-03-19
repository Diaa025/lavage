// components/Hero.jsx
import { stats } from "../data";

export default function Hero({ onReserve }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-28 pb-16 overflow-hidden bg-black">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_70%_50%,rgba(14,165,233,0.12),transparent)]" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-sky-400/10 border border-sky-400/30 text-sky-400 px-4 py-1.5 text-xs tracking-widest uppercase mb-8">
          <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" />
          Service professionnel
        </div>

        {/* Title */}
        <h1 className="font-black text-white text-6xl md:text-8xl lg:text-9xl leading-none tracking-wide uppercase mb-6">
          VOTRE AUTO
          <br />
          <span className="text-sky-400">BRILLE</span>
          <br />
          AUTREMENT.
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-lg font-light max-w-md leading-relaxed mb-12">
          Lavage automobile haut de gamme avec des produits certifiés et une
          équipe de professionnels passionnés par la perfection.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={onReserve}
            className="bg-sky-400 text-black font-bold text-sm tracking-widest uppercase px-9 py-4 hover:bg-sky-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(14,165,233,0.4)] transition-all duration-200"
          >
            Prendre RDV
          </button>
          <a
            href="#formules"
            className="border border-white/10 text-white font-medium text-sm tracking-widest uppercase px-9 py-4 hover:border-sky-400 hover:text-sky-400 transition-all duration-200"
          >
            Voir nos formules
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-12 mt-20 pt-10 border-t border-white/10">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-sky-400 text-4xl font-black leading-none">{s.value}</div>
              <div className="text-gray-500 text-xs tracking-widest uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
