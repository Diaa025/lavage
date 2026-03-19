// src/components/Step2Formule.jsx
import { formules } from "../reservation";

export default function Step2Formule({ selected, onSelect }) {
  return (
    <div>
      <h2 className="text-white text-2xl font-black tracking-widest uppercase mb-2">
        Choisissez votre formule
      </h2>
      <p className="text-gray-400 text-sm mb-8">
        Sélectionnez la formule qui correspond à vos besoins.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {formules.map((f) => (
          <button
            key={f.id}
            onClick={() => onSelect(f.id)}
            className={`flex flex-col text-left p-6 border-2 transition-all duration-200
              ${selected === f.id
                ? "border-sky-400 bg-sky-400/10"
                : "border-white/10 bg-zinc-900 hover:border-sky-400/40"
              }`}
          >
            {f.featured && (
              <span className="inline-block text-xs tracking-widest uppercase px-3 py-1 border bg-sky-400/10 border-sky-400/30 text-sky-400 mb-3 self-start">
                ⭐ Populaire
              </span>
            )}
            <h3 className={`text-xl font-black tracking-widest uppercase mb-1 ${selected === f.id ? "text-sky-400" : "text-white"}`}>
              {f.nom}
            </h3>
            <div className="text-2xl font-black text-sky-400 mb-1">{f.prix} <span className="text-sm">MAD</span></div>
            <div className="text-gray-500 text-xs mb-4">⏱ {f.duree}</div>
            <ul className="flex flex-col gap-1.5">
              {f.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2 text-xs text-gray-400">
                  <span className="w-1 h-1 bg-sky-400 rounded-full flex-shrink-0" />
                  {feat}
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>
    </div>
  );
}
