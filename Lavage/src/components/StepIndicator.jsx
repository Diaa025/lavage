// src/components/StepIndicator.jsx

const steps = [
  { id: 1, label: "Véhicule" },
  { id: 2, label: "Formule" },
  { id: 3, label: "Calendrier" },
  { id: 4, label: "Options" },
  { id: 5, label: "Confirmation" },
];

export default function StepIndicator({ currentStep }) {
  return (
    <div className="flex items-center justify-center mb-12">
      {steps.map((step, i) => (
        <div key={step.id} className="flex items-center">
          {/* Cercle */}
          <div className="flex flex-col items-center">
            <div
              className={`w-9 h-9 flex items-center justify-center text-sm font-bold border-2 transition-all duration-300
                ${currentStep === step.id
                  ? "bg-sky-400 border-sky-400 text-black"
                  : currentStep > step.id
                  ? "bg-sky-400/20 border-sky-400 text-sky-400"
                  : "bg-transparent border-white/20 text-gray-500"
                }`}
            >
              {currentStep > step.id ? "✓" : step.id}
            </div>
            <span
              className={`text-xs mt-1.5 tracking-wide hidden sm:block
                ${currentStep === step.id ? "text-sky-400" : currentStep > step.id ? "text-sky-400/60" : "text-gray-600"}`}
            >
              {step.label}
            </span>
          </div>

          {/* Ligne */}
          {i < steps.length - 1 && (
            <div
              className={`w-12 md:w-20 h-px mx-1 mb-5 transition-all duration-300
                ${currentStep > step.id ? "bg-sky-400" : "bg-white/10"}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
