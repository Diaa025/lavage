// src/components/Catalogue.jsx
import { useState } from "react";
import { services } from "../catalogue";
import CatalogueHeader from "./CatalogueHeader";
import CategoryFilter from "./CategoryFilter";
import ServiceGrid from "./ServiceGrid";
import ServiceModal from "./ServiceModal";

export default function Catalogue({ onReserve }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedService, setSelectedService] = useState(null);

  const filtered =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.categorie === activeCategory);

  return (
    <section className="bg-black min-h-screen px-6 md:px-12 py-24">

      {/* Modal détail service */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onReserve={onReserve}
      />

      <div className="max-w-7xl mx-auto">
        <CatalogueHeader />
        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        <ServiceGrid services={filtered} onSelect={setSelectedService} />
      </div>
    </section>
  );
}
