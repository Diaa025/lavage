// src/components/Step3Calendrier.jsx
import { useState } from "react";
import { creneaux, creneauxPris } from "../reservation";

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

export default function Step3Calendrier({ selectedDate, selectedCreneau, onSelectDate, onSelectCreneau }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1;

  const monthNames = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
  const dayNames = ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const isToday = (day) => day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
  const isPast = (day) => new Date(viewYear, viewMonth, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const isSelected = (day) => selectedDate === `${viewYear}-${String(viewMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;

  const handleDayClick = (day) => {
    if (isPast(day)) return;
    onSelectDate(`${viewYear}-${String(viewMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`);
    onSelectCreneau(null);
  };

  return (
    <div>
      <h2 className="text-white text-2xl font-black tracking-widest uppercase mb-2">
        Date & Créneau
      </h2>
      <p className="text-gray-400 text-sm mb-8">
        Choisissez votre date puis un créneau disponible.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Calendrier */}
        <div className="bg-zinc-900 border border-white/10 p-6">
          {/* Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button onClick={prevMonth} className="text-gray-400 hover:text-white w-8 h-8 flex items-center justify-center border border-white/10 hover:border-white/30 transition-colors">
              ‹
            </button>
            <span className="text-white font-bold text-sm tracking-widest uppercase">
              {monthNames[viewMonth]} {viewYear}
            </span>
            <button onClick={nextMonth} className="text-gray-400 hover:text-white w-8 h-8 flex items-center justify-center border border-white/10 hover:border-white/30 transition-colors">
              ›
            </button>
          </div>

          {/* Jours semaine */}
          <div className="grid grid-cols-7 mb-2">
            {dayNames.map((d) => (
              <div key={d} className="text-center text-xs text-gray-600 tracking-widest py-1">{d}</div>
            ))}
          </div>

          {/* Jours */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: adjustedFirstDay }).map((_, i) => <div key={`e-${i}`} />)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const past = isPast(day);
              const selected = isSelected(day);
              const todayDay = isToday(day);
              return (
                <button
                  key={day}
                  onClick={() => handleDayClick(day)}
                  disabled={past}
                  className={`h-9 w-full text-sm flex items-center justify-center transition-all duration-150
                    ${selected ? "bg-sky-400 text-black font-bold"
                    : past ? "text-gray-700 cursor-not-allowed"
                    : todayDay ? "border border-sky-400/50 text-sky-400 hover:bg-sky-400/10"
                    : "text-gray-300 hover:bg-zinc-700"}`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Créneaux */}
        <div>
          <div className="text-gray-500 text-xs tracking-widest uppercase mb-4">
            {selectedDate ? `Créneaux du ${selectedDate}` : "Sélectionnez d'abord une date"}
          </div>
          {selectedDate ? (
            <div className="grid grid-cols-3 gap-2">
              {creneaux.map((c) => {
                const pris = creneauxPris.includes(c);
                const sel = selectedCreneau === c;
                return (
                  <button
                    key={c}
                    disabled={pris}
                    onClick={() => !pris && onSelectCreneau(c)}
                    className={`py-2.5 text-sm font-medium border transition-all duration-150
                      ${sel ? "bg-sky-400 border-sky-400 text-black font-bold"
                      : pris ? "border-white/5 text-gray-700 cursor-not-allowed bg-zinc-900/50 line-through"
                      : "border-white/10 text-gray-300 hover:border-sky-400/40 hover:text-white bg-zinc-900"}`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-40 border border-white/10 bg-zinc-900 text-gray-600 text-sm">
              Choisissez une date
            </div>
          )}

          {/* Légende */}
          <div className="flex gap-4 mt-4">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="w-3 h-3 bg-sky-400" /> Sélectionné
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="w-3 h-3 border border-white/10 bg-zinc-900/50" /> Indisponible
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
