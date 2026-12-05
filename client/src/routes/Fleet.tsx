import Responsive from "../components/mobile/Responsive";
import MobileFleet from "../features/fleet/mobile/MobileFleet";
import FleetHero from "../features/fleet/FleetHero";
import FleetList from "../features/fleet/FleetList";
import { useEffect, useRef } from "react";
import { useAnimation, useInView } from "framer-motion";
import Seo from "../components/layout/Seo";
const Fleet = () => {
  

  // Framer Motion animation control
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, {
    amount: 0.1, // triggers earlier for mobile
    margin: "-10% 0px", // ensures visibility trigger on small screens
  });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  

  return (
    <>
      <Seo
        title="Our Fleet | Excavation & Infrastructure Machinery | SVB Infra Projects"
        description="SVB Infra Projects operates a modern fleet of excavation and infrastructure machinery supporting soil and rock excavation projects across Bengaluru and Andhra Pradesh."
        path="/our-fleet-2"
      />
      <Responsive
        mobile={<MobileFleet />}
        desktop={
          <>
      <div className="">
        {/* ===== Fleet Banner ===== */}
        <FleetHero />

        {/* ===== Section: Fleet Cards ===== */}
        <FleetList />
      </div>
          </>
        }
      />
    </>
  );
};

export default Fleet;