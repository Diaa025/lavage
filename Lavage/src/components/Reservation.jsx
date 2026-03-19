// src/components/Reservation.jsx
import { useState } from "react";
import StepIndicator from "./StepIndicator";
import Step1Vehicule from "./Step1Vehicule";
import Step2Formule from "./Step2Formule";
import Step3Calendrier from "./Step3Calendrier";
import Step4Options from "./Step4Options";
import Step5Confirmation from "./Step5Confirmation";
import ReservationSuccess from "./ReservationSuccess";

const TOTAL_STEPS = 5;

export default function Reservation() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  const [data, setData] = useState({
    vehicule: null,
    formule: null,
    date: null,
    creneau: null,
    options: [],
  });

  // Validation par étape
  const canNext = () => {
    if (step === 1) return !!data.vehicule;
    if (step === 2) return !!data.formule;
    if (step === 3) return !!data.date && !!data.creneau;
    if (step === 4) return true; // options facultatives
    return false;
  };

  const handleNext = () => { if (canNext()) setStep(s => s + 1); };
  const handleBack = () => setStep(s => s - 1);

  const toggleOption = (id) => {
    setData(prev => ({
      ...prev,
      options: prev.options.includes(id)
        ? prev.options.filter(o => o !== id)
        : [...prev.options, id],
    }));
  };

  const handleConfirm = (contact) => {
    // TODO: envoyer data + contact au backend
    console.log("Réservation:", { ...data, ...contact });
    setDone(true);
  };

  const handleReset = () => {
    setStep(1);
    setDone(false);
    setData({ vehicule: null, formule: null, date: null, creneau: null, options: [] });
  };

  return (
    <section className="bg-black min-h-screen px-6 md:px-12 py-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <p className="text-sky-400 text-xs tracking-[4px] uppercase mb-3">Réservation en ligne</p>
        <h1 className="text-white text-4xl md:text-5xl font-black tracking-widest uppercase mb-12">
          RÉSERVER
        </h1>

        {done ? (
          <ReservationSuccess onReset={handleReset} />
        ) : (
          <>
            <StepIndicator currentStep={step} />

            {/* Contenu de l'étape */}
            <div className="min-h-[400px]">
              {step === 1 && (
                <Step1Vehicule
                  selected={data.vehicule}
                  onSelect={(v) => setData(prev => ({ ...prev, vehicule: v }))}
                />
              )}
              {step === 2 && (
                <Step2Formule
                  selected={data.formule}
                  onSelect={(f) => setData(prev => ({ ...prev, formule: f }))}
                />
              )}
              {step === 3 && (
                <Step3Calendrier
                  selectedDate={data.date}
                  selectedCreneau={data.creneau}
                  onSelectDate={(d) => setData(prev => ({ ...prev, date: d }))}
                  onSelectCreneau={(c) => setData(prev => ({ ...prev, creneau: c }))}
                />
              )}
              {step === 4 && (
                <Step4Options
                  selected={data.options}
                  onToggle={toggleOption}
                />
              )}
              {step === 5 && (
                <Step5Confirmation
                  data={data}
                  onConfirm={handleConfirm}
                />
              )}
            </div>

            {/* Navigation boutons */}
            {step < TOTAL_STEPS && (
              <div className="flex justify-between mt-10 pt-6 border-t border-white/10">
                <button
                  onClick={handleBack}
                  disabled={step === 1}
                  className="border border-white/10 text-gray-400 px-8 py-3 text-xs tracking-widest uppercase hover:border-white/30 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  ← Retour
                </button>
                <button
                  onClick={handleNext}
                  disabled={!canNext()}
                  className="bg-sky-400 text-black font-bold px-8 py-3 text-xs tracking-widest uppercase hover:bg-sky-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Suivant →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
