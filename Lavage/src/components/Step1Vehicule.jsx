// src/components/Step1Vehicule.jsx
import { vehicules } from "../reservation";

export default function Step1Vehicule({ selected, onSelect }) {
  return (
    <div>
      <h2 className="text-white text-2xl font-black tracking-widest uppercase mb-2">
        Type de véhicule
      </h2>
      <p className="text-gray-400 text-sm mb-8">
        Sélectionnez le type de votre véhicule.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {vehicules.map((v) => (
          <button
            key={v.id}
            onClick={() => onSelect(v.id)}
            className={`flex flex-col items-center gap-3 p-6 border-2 transition-all duration-200
              ${selected === v.id
                ? "border-sky-400 bg-sky-400/10"
                : "border-white/10 bg-zinc-900 hover:border-sky-400/40"
              }`}
          >
            <span className="text-4xl">{v.icon}</span>
            <span className={`font-bold text-sm tracking-wide ${selected === v.id ? "text-sky-400" : "text-white"}`}>
              {v.label}
            </span>
            <span className="text-gray-500 text-xs text-center">{v.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
