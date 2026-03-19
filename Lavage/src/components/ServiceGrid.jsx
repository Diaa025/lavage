// src/components/ServiceGrid.jsx
import ServiceCard from "./ServiceCard";

export default function ServiceGrid({ services, onSelect }) {
  if (services.length === 0) {
    return (
      <div className="text-center py-24 text-gray-600">
        <div className="text-5xl mb-4">🔍</div>
        <p className="text-lg">Aucun service dans cette catégorie.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} onClick={onSelect} />
      ))}
    </div>
  );
}
