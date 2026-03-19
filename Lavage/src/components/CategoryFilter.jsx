// src/components/CategoryFilter.jsx
import { categories, services } from "../catalogue";

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-3 mb-12">
      {categories.map((cat) => {
        const count =
          cat.id === "all"
            ? services.length
            : services.filter((s) => s.categorie === cat.id).length;

        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            className={`text-xs tracking-widest uppercase px-5 py-2.5 border transition-all duration-200
              ${active === cat.id
                ? "bg-sky-400 text-black border-sky-400 font-bold"
                : "border-white/10 text-gray-400 hover:border-sky-400/40 hover:text-white"
              }`}
          >
            {cat.label}
            <span className="ml-2 opacity-60">({count})</span>
          </button>
        );
      })}
    </div>
  );
}
