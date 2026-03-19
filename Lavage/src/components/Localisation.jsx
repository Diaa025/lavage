// components/Localisation.jsx
import { contact } from "../data";

const infos = [
  { icon: "📍", label: "Adresse", value: contact.adresse },
  { icon: "🕐", label: "Horaires", value: contact.horaires },
  { icon: "📞", label: "Téléphone", value: contact.telephone },
  { icon: "✉️", label: "Email", value: contact.email },
];

export default function Localisation({ onReserve }) {
  return (
    <section id="localisation" className="bg-black px-6 md:px-12 py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <p className="text-sky-400 text-xs tracking-[4px] uppercase mb-3">Nous trouver</p>
        <h2 className="text-white text-4xl md:text-5xl font-black tracking-widest uppercase mb-14">
          OÙ NOUS SOMMES
        </h2>

        {/* Two columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Info block */}
          <div className="flex flex-col gap-8">
            {infos.map((info) => (
              <div key={info.label} className="flex gap-5 items-start">
                <div className="w-11 h-11 bg-sky-400/10 border border-sky-400/30 flex items-center justify-center text-xl flex-shrink-0">
                  {info.icon}
                </div>
                <div>
                  <div className="text-sky-400 text-xs tracking-widest uppercase mb-1">
                    {info.label}
                  </div>
                  <div className="text-gray-300 text-sm leading-relaxed">
                    {info.value}
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={onReserve}
              className="mt-4 bg-sky-400 text-black font-bold text-sm tracking-widest uppercase px-9 py-4 hover:bg-sky-300 hover:-translate-y-0.5 transition-all duration-200 self-start"
            >
              Prendre RDV maintenant
            </button>
          </div>

          {/* Map */}
          <div className="bg-zinc-900 border border-white/10 overflow-hidden h-96">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=-7.6500%2C33.5500%2C-7.5500%2C33.6200&layer=mapnik"
              title="Localisation AutoClean Casablanca"
              className="w-full h-full border-none"
              style={{ filter: "invert(90%) hue-rotate(180deg)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
