// src/components/ReservationSuccess.jsx

export default function ReservationSuccess({ onReset }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-20 h-20 bg-sky-400/10 border-2 border-sky-400 flex items-center justify-center text-4xl mb-6">
        ✅
      </div>
      <h2 className="text-white text-3xl font-black tracking-widest uppercase mb-3">
        Réservation confirmée !
      </h2>
      <p className="text-gray-400 text-sm max-w-md leading-relaxed mb-8">
        Votre réservation a bien été enregistrée. Vous recevrez une confirmation par email et/ou SMS très prochainement.
      </p>
      <button
        onClick={onReset}
        className="border border-white/10 text-gray-300 hover:border-sky-400 hover:text-sky-400 text-xs tracking-widest uppercase px-8 py-3 transition-colors"
      >
        Faire une nouvelle réservation
      </button>
    </div>
  );
}
