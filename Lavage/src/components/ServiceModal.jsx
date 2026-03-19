// src/components/ServiceModal.jsx
import Badge from "./Badge";

export default function ServiceModal({ service, onClose, onReserve }) {
  if (!service) return null;

  const { nom, description, prix, duree, historique, options, photo, badge } = service;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-zinc-900 border border-white/10 w-full max-w-lg max-h-[90vh] overflow-y-auto">

        {/* Photo header */}
        <div className="bg-zinc-800 h-48 flex items-center justify-center text-7xl border-b border-white/10 relative">
          {photo}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white w-8 h-8 flex items-center justify-center border border-white/10 hover:border-white/40 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-8">
          {/* Badge + Titre */}
          <div className="mb-3">
            <Badge label={badge} />
          </div>
          <h2 className="text-white text-2xl font-black tracking-wide uppercase mb-3">
            {nom}
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            {description}
          </p>

          {/* Prix + Durée */}
          <div className="flex gap-8 mb-6 pb-6 border-b border-white/10">
            <div>
              <div className="text-gray-500 text-xs tracking-widest uppercase mb-1">Tarif</div>
              <div className="text-sky-400 text-3xl font-black">
                {prix} <span className="text-lg">MAD</span>
              </div>
            </div>
            <div>
              <div className="text-gray-500 text-xs tracking-widest uppercase mb-1">Durée</div>
              <div className="text-white text-2xl font-bold">⏱ {duree}</div>
            </div>
          </div>

          {/* Options incluses */}
          <div className="mb-6">
            <div className="text-gray-500 text-xs tracking-widest uppercase mb-3">
              Inclus dans ce service
            </div>
            <ul className="flex flex-col gap-2">
              {options.map((opt) => (
                <li key={opt} className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 bg-sky-400 rounded-full flex-shrink-0" />
                  {opt}
                </li>
              ))}
            </ul>
          </div>

          {/* Historique */}
          <div className="bg-zinc-800 border border-white/10 p-4 mb-6">
            <div className="text-gray-500 text-xs tracking-widest uppercase mb-2">
              📋 Historique
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{historique}</p>
          </div>

          {/* CTA */}
          <button
            onClick={() => { onReserve(); onClose(); }}
            className="w-full bg-sky-400 text-black font-bold text-sm tracking-widest uppercase py-4 hover:bg-sky-300 transition-colors"
          >
            Réserver ce service
          </button>
        </div>
      </div>
    </div>
  );
}
