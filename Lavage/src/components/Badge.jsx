// src/components/Badge.jsx

const colors = {
  Populaire:   "bg-sky-400/10 border-sky-400/30 text-sky-400",
  Premium:     "bg-purple-400/10 border-purple-400/30 text-purple-400",
  "Best-seller":"bg-green-400/10 border-green-400/30 text-green-400",
  Excellence:  "bg-amber-400/10 border-amber-400/30 text-amber-400",
  "Sur RDV":   "bg-red-400/10 border-red-400/30 text-red-400",
};

export default function Badge({ label }) {
  if (!label) return null;
  return (
    <span className={`inline-block text-xs tracking-widest uppercase px-3 py-1 border ${colors[label] || "bg-sky-400/10 border-sky-400/30 text-sky-400"}`}>
      {label}
    </span>
  );
}
