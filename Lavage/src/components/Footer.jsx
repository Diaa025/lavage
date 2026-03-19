// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/10 px-6 md:px-12 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-sky-400 text-xl font-black tracking-widest uppercase">
          Corner Wash
        </span>
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} CornerWash. Tous droits réservés.
        </p>
        <div className="flex gap-6 text-xs text-gray-500 tracking-widest uppercase">
          <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
