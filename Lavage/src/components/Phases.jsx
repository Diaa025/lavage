// components/Phases.jsx
import { phases } from "../data";

function PhaseCard({ phase, isLast }) {
  return (
    <div className="relative flex flex-col p-10 border border-white/10 hover:border-sky-400/30 transition-colors duration-300">
      {/* Big number background */}
      <span className="text-8xl font-black text-sky-400/10 leading-none mb-4 select-none">
        {phase.num}
      </span>

      {/* Icon */}
      <span className="text-3xl mb-4">{phase.icon}</span>

      {/* Title */}
      <h3 className="text-white font-semibold text-lg mb-2">{phase.title}</h3>

      {/* Desc */}
      <p className="text-gray-400 text-sm leading-relaxed">{phase.desc}</p>

      {/* Connector line (not on last card) */}
      {!isLast && (
        <div className="hidden md:block absolute top-1/2 -right-px w-px h-2/5 -translate-y-1/2 bg-gradient-to-b from-transparent via-sky-400/40 to-transparent" />
      )}
    </div>
  );
}

export default function Phases() {
  return (
    <section id="phases" className="bg-black px-6 md:px-12 py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <p className="text-sky-400 text-xs tracking-[4px] uppercase mb-3">Notre processus</p>
        <h2 className="text-white text-4xl md:text-5xl font-black tracking-widest uppercase mb-4">
          COMMENT ÇA MARCHE
        </h2>
        <p className="text-gray-400 font-light max-w-md leading-relaxed mb-14">
          Un processus en 4 étapes soigneusement orchestré pour un résultat
          irréprochable.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {phases.map((phase, i) => (
            <PhaseCard
              key={phase.id}
              phase={phase}
              isLast={i === phases.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
