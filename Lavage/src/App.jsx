// App.jsx
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Formules from "./components/Formules";
import Phases from "./components/Phases";
import Temoignages from "./components/Temoignages";
import Localisation from "./components/Localisation";
import Footer from "./components/Footer";
import RdvModal from "./components/RdvModal";
import Catalogue from "./components/catalogue";
import Reservation from "./components/Reservation";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Reservation/>
      <Catalogue onReserve={openModal} />
      <RdvModal isOpen={modalOpen} onClose={closeModal} />
      <Navbar onReserve={openModal} />
      <Hero onReserve={openModal} />
      <Formules onReserve={openModal} />
      <Phases />
      <Temoignages />
      <Localisation onReserve={openModal} />
      <Footer />
    </div>
  );
}