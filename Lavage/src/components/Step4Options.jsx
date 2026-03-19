// src/components/Step4Options.jsx
import { optionsSupp } from "../reservation";

export default function Step4Options({ selected, onToggle }) {
  return (
    <div>
      <h2 className="text-white text-2xl font-black tracking-widest uppercase mb-2">
        Options supplémentaires
      </h2>
      <p className="text-gray-400 text-sm mb-8">
        Ajoutez des options à votre prestation. (Facultatif)
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {optionsSupp.map((opt) => {
          const isSelected = selected.includes(opt.id);
          return (
            <button
              key={opt.id}
              onClick={() => onToggle(opt.id)}
              className={`flex items-center gap-4 p-5 border-2 text-left transition-all duration-200
                ${isSelected
                  ? "border-sky-400 bg-sky-400/10"
                  : "border-white/10 bg-zinc-900 hover:border-sky-400/40"
                }`}
            >
              <span className="text-3xl">{opt.icon}</span>
              <div className="flex-1">
                <div className={`font-bold text-sm ${isSelected ? "text-sky-400" : "text-white"}`}>
                  {opt.label}
                </div>
                <div className="text-sky-400 text-sm font-black">+{opt.prix} MAD</div>
              </div>
              <div className={`w-5 h-5 flex items-center justify-center border-2 flex-shrink-0
                ${isSelected ? "border-sky-400 bg-sky-400" : "border-white/20"}`}>
                {isSelected && <span className="text-black text-xs font-bold">✓</span>}
              </div>
            </button>
          );
        })}
      </div>

      {selected.length === 0 && (
        <p className="text-gray-600 text-sm mt-6 text-center">Aucune option sélectionnée — vous pouvez continuer sans.</p>
      )}
    </div>
  );
}
