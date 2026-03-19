// components/Formules.jsx
import { formules } from "../data";

function FormuleCard({ formule, onReserve }) {
  const { name, badge, price, featured, desc, features } = formule;

  return (
    <div
      className={`relative flex flex-col p-10 cursor-pointer transition-transform duration-300 hover:-translate-y-1
        ${featured
          ? "bg-sky-400"
          : "bg-zinc-900 border border-white/10 hover:border-sky-400/40"
        }`}
    >
      {/* Badge */}
      <span
        className={`inline-block self-start text-xs tracking-widest uppercase px-3 py-1 mb-5 border
          ${featured
            ? "bg-black/10 border-black/20 text-black"
            : "bg-sky-400/10 border-sky-400/30 text-sky-400"
          }`}
      >
        {badge}
      </span>

      {/* Name */}
      <h3
        className={`text-3xl font-black tracking-widest uppercase mb-2
          ${featured ? "text-black" : "text-white"}`}
      >
        {name}
      </h3>

      {/* Price */}
      <div
        className={`text-5xl font-black leading-none mb-2
          ${featured ? "text-black" : "text-sky-400"}`}
      >
        <span className="text-xl font-semibold">MAD </span>{price}
      </div>

      {/* Desc */}
      <p
        className={`text-sm leading-relaxed mb-7
          ${featured ? "text-black/70" : "text-gray-400"}`}
      >
        {desc}
      </p>

      {/* Features */}
      <ul className="flex flex-col gap-3 mb-8 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0
                ${featured ? "bg-black" : "bg-sky-400"}`}
            />
            <span className={featured ? "text-black" : "text-gray-300"}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={onReserve}
        className={`w-full py-3 text-xs font-bold tracking-widest uppercase transition-all duration-200
          ${featured
            ? "bg-black text-white hover:bg-zinc-900"
            : "bg-sky-400 text-black hover:bg-sky-300"
          }`}
      >
        Choisir cette formule
      </button>
    </div>
  );
}

export default function Formules({ onReserve }) {
  return (
    <section id="formules" className="bg-zinc-950 px-6 md:px-12 py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <p className="text-sky-400 text-xs tracking-[4px] uppercase mb-3">Nos offres</p>
        <h2 className="text-white text-4xl md:text-5xl font-black tracking-widest uppercase mb-4">
          CHOISISSEZ VOTRE FORMULE
        </h2>
        <p className="text-gray-400 font-light max-w-md leading-relaxed mb-14">
          Des formules adaptées à tous les besoins, avec des produits
          professionnels et un résultat garanti.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
          {formules.map((f) => (
            <FormuleCard key={f.id} formule={f} onReserve={onReserve} />
          ))}
        </div>
      </div>
    </section>
  );
}
