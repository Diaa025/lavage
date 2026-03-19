// src/components/ServiceCard.jsx
import Badge from "./Badge";

export default function ServiceCard({ service, onClick }) {
  const { nom, description, prix, duree, photo, badge } = service;

  return (
    <div
      onClick={() => onClick(service)}
      className="bg-zinc-900 border border-white/10 hover:border-sky-400/40 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col"
    >
      {/* Photo */}
      <div className="bg-zinc-800 h-40 flex items-center justify-center text-5xl border-b border-white/10">
        {photo}
      </div>

      {/* Contenu */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <Badge label={badge} />
        </div>

        <h3 className="text-white font-bold text-base leading-snug mb-2">
          {nom}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4 line-clamp-2">
          {description}
        </p>

        {/* Prix + Durée */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <span className="text-sky-400 text-xl font-black">{prix} MAD</span>
          <span className="text-gray-500 text-sm">⏱ {duree}</span>
        </div>

        {/* Bouton */}
        <button className="mt-3 w-full border border-white/10 text-gray-300 hover:border-sky-400 hover:text-sky-400 text-xs tracking-widest uppercase py-2.5 transition-colors duration-200">
          Voir les détails
        </button>
      </div>
    </div>
  );
}
