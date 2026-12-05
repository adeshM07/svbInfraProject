import Responsive from "../components/mobile/Responsive";
import MobilePortfolio from "../features/portfolio/mobile/MobilePortfolio";
import OngoingProjects from "../features/portfolio/OngoingProjects";
import LatestProjects from "../features/portfolio/LatestProjects";
import Reviews from "../features/portfolio/Reviews";
import Gallery from "../features/portfolio/Gallery";
import Seo from "../components/layout/Seo";

const Portfolio = () => {
  
  
  return (
    <>
      <Seo
        title="Excavation Projects & Site Photos | SVB Infra"
        description="Client projects and site photos of excavation, rock work, soil retention and dewatering by SVB Infra Projects."
        path="/portfolio"
      />
      <Responsive
        mobile={<MobilePortfolio />}
        desktop={
          <>
      <div className="flex flex-col gap-10 lg:gap-[13vh] my-13 lg:my-30">
        <OngoingProjects />
        <LatestProjects />
        <Reviews />
        <Gallery />
      </div>
          </>
        }
      />
    </>
  );
};

export default Portfolio;
