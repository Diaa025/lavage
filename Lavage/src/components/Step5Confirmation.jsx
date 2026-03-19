// src/components/Step5Confirmation.jsx
import { vehicules, formules, optionsSupp } from "../reservation";
import { useState } from "react";

export default function Step5Confirmation({ data, onConfirm }) {
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [notif, setNotif] = useState({ email: true, sms: false });

  const vehicule = vehicules.find(v => v.id === data.vehicule);
  const formule = formules.find(f => f.id === data.formule);
  const options = optionsSupp.filter(o => data.options.includes(o.id));
  const total = (formule?.prix || 0) + options.reduce((sum, o) => sum + o.prix, 0);

  const handleSubmit = () => {
    if (!nom || !telephone || !email) return;
    // TODO: connecter au backend (API email/SMS)
    onConfirm({ nom, telephone, email, notif });
  };

  return (
    <div>
      <h2 className="text-white text-2xl font-black tracking-widest uppercase mb-2">
        Confirmation
      </h2>
      <p className="text-gray-400 text-sm mb-8">
        Vérifiez votre réservation et renseignez vos coordonnées.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Résumé */}
        <div className="bg-zinc-900 border border-white/10 p-6">
          <div className="text-gray-500 text-xs tracking-widest uppercase mb-4">Résumé de votre réservation</div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <span className="text-2xl">{vehicule?.icon}</span>
              <div>
                <div className="text-gray-500 text-xs uppercase tracking-widest">Véhicule</div>
                <div className="text-white font-semibold">{vehicule?.label}</div>
              </div>
            </div>
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <div className="text-gray-500 text-xs uppercase tracking-widest">Formule</div>
                <div className="text-white font-semibold">{formule?.nom}</div>
                <div className="text-gray-500 text-xs">⏱ {formule?.duree}</div>
              </div>
              <div className="text-sky-400 font-black">{formule?.prix} MAD</div>
            </div>
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <div className="text-gray-500 text-xs uppercase tracking-widest">Date & Heure</div>
                <div className="text-white font-semibold">{data.date}</div>
                <div className="text-sky-400 text-sm font-bold">{data.creneau}</div>
              </div>
            </div>
            {options.length > 0 && (
              <div className="pb-4 border-b border-white/10">
                <div className="text-gray-500 text-xs uppercase tracking-widest mb-2">Options</div>
                {options.map(o => (
                  <div key={o.id} className="flex justify-between text-sm text-gray-300 mb-1">
                    <span>{o.icon} {o.label}</span>
                    <span className="text-sky-400">+{o.prix} MAD</span>
                  </div>
                ))}
              </div>
            )}
            <div className="flex justify-between items-center">
              <div className="text-white font-black text-lg">TOTAL</div>
              <div className="text-sky-400 text-2xl font-black">{total} MAD</div>
            </div>
          </div>
        </div>

        {/* Formulaire coordonnées */}
        <div className="flex flex-col gap-4">
          {[
            { label: "Nom complet", value: nom, set: setNom, type: "text", placeholder: "Votre nom" },
            { label: "Téléphone", value: telephone, set: setTelephone, type: "tel", placeholder: "+212 6XX XXX XXX" },
            { label: "Email", value: email, set: setEmail, type: "email", placeholder: "votre@email.com" },
          ].map(field => (
            <div key={field.label}>
              <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">{field.label}</label>
              <input
                type={field.type}
                value={field.value}
                onChange={e => field.set(e.target.value)}
                placeholder={field.placeholder}
                className="w-full bg-black border border-white/10 text-white px-4 py-3 text-sm outline-none focus:border-sky-400 transition-colors"
              />
            </div>
          ))}

          {/* Notifications */}
          <div>
            <div className="text-gray-500 text-xs tracking-widest uppercase mb-3">Notifications</div>
            <div className="flex gap-4">
              {[
                { id: "email", label: "📧 Email" },
                { id: "sms", label: "📱 SMS" },
              ].map(n => (
                <button
                  key={n.id}
                  onClick={() => setNotif(prev => ({ ...prev, [n.id]: !prev[n.id] }))}
                  className={`flex items-center gap-2 px-4 py-2.5 border text-sm transition-colors
                    ${notif[n.id] ? "border-sky-400 bg-sky-400/10 text-sky-400" : "border-white/10 text-gray-400 hover:border-white/30"}`}
                >
                  <div className={`w-4 h-4 border flex items-center justify-center flex-shrink-0 ${notif[n.id] ? "border-sky-400 bg-sky-400" : "border-white/30"}`}>
                    {notif[n.id] && <span className="text-black text-xs">✓</span>}
                  </div>
                  {n.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-gray-600 text-xs">
            * La confirmation par email/SMS sera envoyée après validation. (Backend à connecter)
          </p>
        </div>
      </div>

      {/* Bouton final */}
      <button
        onClick={handleSubmit}
        disabled={!nom || !telephone || !email}
        className="mt-8 w-full bg-sky-400 text-black font-bold text-sm tracking-widest uppercase py-4 hover:bg-sky-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        ✅ Confirmer la réservation
      </button>
    </div>
  );
}
