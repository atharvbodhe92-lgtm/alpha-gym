import { useState } from "react";
import { MotionConfig } from "framer-motion";
import NavbarAndHero from "./components/NavbarAndHero";
import ProgramsAndBMI from "./components/ProgramsAndBMI";
import PlansAndSchedule from "./components/PlansAndSchedule";
import { TrialModal, Footer } from "./components/TrialModalAndFooter";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Free 3-Day Trial Pass");

  const openModal = (planName) => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070709] text-white">
        <NavbarAndHero onOpenModal={openModal} />
        <main>
          <ProgramsAndBMI onOpenModal={openModal} />
          <PlansAndSchedule onOpenModal={openModal} />
        </main>
        <Footer onOpenModal={openModal} />
        <TrialModal
          isOpen={modalOpen}
          selectedPlan={selectedPlan}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}