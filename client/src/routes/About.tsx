import Responsive from "../components/mobile/Responsive";
import MobileAbout from "../features/about/mobile/MobileAbout";
import AboutBanner from "../features/about/AboutBanner";
import AboutCompany from "../features/about/AboutCompany";
import Seo from "../components/layout/Seo";
import Highlights from "../features/about/Highlights";

const About = () => {
  return (
    <>
      <Seo
        title="About Us | Excavation , Land leveling Contractors"
        description="SVB Infra Projects is a Bengaluru-based excavation and infrastructure contractor specializing in soil excavation, rock excavation, and site development works."
        path="/about-us"
      />
      <Responsive
        mobile={<MobileAbout />}
        desktop={
          <>
      <div className="flex flex-col">
        <AboutBanner />
        <div className="flex flex-col my-[70px] lg:my-[100px] xl:my-[120px] gap-30">
          <AboutCompany />
          <div
            className="px-3 sm:px-5 xl:px-30"
          >
            <Highlights></Highlights>
          </div>
        </div>
      </div>
          </>
        }
      />
    </>
  );
};

export default About;
