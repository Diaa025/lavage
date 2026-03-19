// components/RdvModal.jsx
import { useState } from "react";
import { formules } from "../data";

export default function RdvModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    nom: "",
    telephone: "",
    formule: "Standard",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    // TODO: envoyer les données au backend
    console.log("RDV soumis:", form);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm flex items-center justify-center px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-zinc-900 border border-white/10 p-10 w-full max-w-md">
        <h2 className="text-white text-4xl font-black tracking-widest uppercase mb-8">
          Prendre RDV
        </h2>

        {/* Nom */}
        <div className="mb-5">
          <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">
            Nom complet
          </label>
          <input
            type="text"
            name="nom"
            value={form.nom}
            onChange={handleChange}
            placeholder="Votre nom"
            className="w-full bg-black border border-white/10 text-white px-4 py-3 text-sm outline-none focus:border-sky-400 transition-colors"
          />
        </div>

        {/* Téléphone */}
        <div className="mb-5">
          <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">
            Téléphone
          </label>
          <input
            type="tel"
            name="telephone"
            value={form.telephone}
            onChange={handleChange}
            placeholder="+212 6XX XXX XXX"
            className="w-full bg-black border border-white/10 text-white px-4 py-3 text-sm outline-none focus:border-sky-400 transition-colors"
          />
        </div>

        {/* Formule */}
        <div className="mb-5">
          <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">
            Formule
          </label>
          <select
            name="formule"
            value={form.formule}
            onChange={handleChange}
            className="w-full bg-black border border-white/10 text-white px-4 py-3 text-sm outline-none focus:border-sky-400 transition-colors"
          >
            {formules.map((f) => (
              <option key={f.id} value={f.name} className="bg-zinc-900">
                {f.name} — {f.price} MAD
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="mb-8">
          <label className="block text-gray-500 text-xs tracking-widest uppercase mb-2">
            Date souhaitée
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full bg-black border border-white/10 text-white px-4 py-3 text-sm outline-none focus:border-sky-400 transition-colors"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="border border-white/10 text-gray-400 px-6 py-3 text-xs tracking-widest uppercase hover:border-gray-400 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 bg-sky-400 text-black font-bold text-xs tracking-widest uppercase py-3 hover:bg-sky-300 transition-colors"
          >
            Confirmer le RDV
          </button>
        </div>
      </div>
    </div>
  );
}
