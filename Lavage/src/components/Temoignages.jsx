// components/Temoignages.jsx
import { temoignages } from "../data";

function Stars({ count }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-sky-400 text-sm">★</span>
      ))}
    </div>
  );
}

function TemoignageCard({ temo }) {
  return (
    <div className="relative bg-zinc-900 border border-white/10 p-8 hover:border-sky-400/30 transition-colors duration-300">
      {/* Big quote mark */}
      <span className="absolute top-0 left-6 text-8xl font-black text-sky-400/10 leading-none select-none">
        "
      </span>

      <Stars count={temo.stars} />

      <p className="text-gray-400 text-sm leading-relaxed italic mb-6">
        {temo.text}
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-sky-700 flex items-center justify-center text-black font-bold text-sm flex-shrink-0">
          {temo.initiale}
        </div>
        <div>
          <div className="text-white font-semibold text-sm">{temo.name}</div>
          <div className="text-gray-500 text-xs">{temo.date}</div>
        </div>
      </div>
    </div>
  );
}

export default function Temoignages() {
  return (
    <section id="temoignages" className="bg-zinc-950 px-6 md:px-12 py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <p className="text-sky-400 text-xs tracking-[4px] uppercase mb-3">Avis clients</p>
        <h2 className="text-white text-4xl md:text-5xl font-black tracking-widest uppercase mb-4">
          ILS NOUS FONT CONFIANCE
        </h2>
        <p className="text-gray-400 font-light max-w-md leading-relaxed mb-14">
          Plus de 500 clients satisfaits. Voici ce qu'ils disent de nous.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {temoignages.map((t) => (
            <TemoignageCard key={t.id} temo={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
