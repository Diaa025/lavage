// src/components/CatalogueHeader.jsx

export default function CatalogueHeader() {
  return (
    <div className="mb-12">
      <p className="text-sky-400 text-xs tracking-[4px] uppercase mb-3">
        Nos services
      </p>
      <h1 className="text-white text-4xl md:text-5xl font-black tracking-widest uppercase mb-4">
        CATALOGUE
      </h1>
      <p className="text-gray-400 font-light max-w-lg leading-relaxed">
        Découvrez l'ensemble de nos prestations avec tarifs, durées et options
        incluses. Cliquez sur un service pour voir les détails.
      </p>
    </div>
  );
}
