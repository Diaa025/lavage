// components/Navbar.jsx
import { useState } from "react";

const navLinks = [
  { href: "#formules", label: "Formules" },
  { href: "#phases", label: "Comment ça marche" },
  { href: "#temoignages", label: "Avis" },
  { href: "#localisation", label: "Localisation" },
];

export default function Navbar({ onReserve }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <span className="text-sky-400 text-2xl font-black tracking-widest uppercase">
          Corner Wash
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-400 hover:text-white text-xs tracking-widest uppercase transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA button */}
        <button
          onClick={onReserve}
          className="hidden md:block bg-sky-400 text-black font-bold text-xs tracking-widest uppercase px-6 py-2.5 hover:bg-sky-300 transition-colors duration-200"
        >
          Réserver
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-gray-400 hover:text-white text-sm tracking-widest uppercase"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { onReserve(); setMenuOpen(false); }}
            className="bg-sky-400 text-black font-bold text-xs tracking-widest uppercase px-6 py-3 w-full"
          >
            Réserver
          </button>
        </div>
      )}
    </nav>
  );
}
