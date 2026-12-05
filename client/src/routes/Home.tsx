import Responsive from "../components/mobile/Responsive";
import MobileHome from "../features/home/mobile/MobileHome";
import HomeBanner from "../features/home/HomeBanner";
import AboutIntro from "../features/home/AboutIntro";
import Pillars from "../features/home/Pillars";
import FleetStrip from "../features/home/FleetStrip";
import ProjectShowcase from "../features/home/ProjectShowcase";
import CtaBanner from "../features/home/CtaBanner";

import Seo from "../components/layout/Seo";

const Home = () => {
  
  
  

  

  return (
    <>
      <Seo
        title="Soil & Rock Excavation Contractors in Bengaluru & Andhra Pradesh | SVB Infra Projects"
        description="SVB Infra Projects undertakes soil and rock excavation and infrastructure works in Bengaluru , Penagunda and across the Sri Sathya Sai district of Andhra Pradesh."
        path="/"
      />
      <Responsive
        mobile={<MobileHome />}
        desktop={
          <>
      <div className="bg-transparent w-full">
        <HomeBanner />

        <div
          id="secondSection"
          className="mx-auto px-3 sm:px-5 xl:px-30 w-full bg-white flex flex-col gap-15 md:gap-25 py-10 md:py-25"
        >
          <AboutIntro />

          {/* pillar */}
          <Pillars />
          {/* fleet */}

          <FleetStrip />
          <ProjectShowcase />
          <CtaBanner />
        </div>
      </div>
          </>
        }
      />
    </>
  );
};

export default Home;
