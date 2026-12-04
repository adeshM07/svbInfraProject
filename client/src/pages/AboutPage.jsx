import React from "react";
import "../CSS/About.css";
import bgIMG from "../assets/aboutCompanyIMG.webp";
import Seo from "../component/common/Seo";
import "../CSS/Landing.css";
import AboutHighlights from "./AboutHighlights";

import ButtonLink from "../component/common/ButtonLink";
import aboutBanner from "../assets/aboutBannerIMG.webp";

const AboutPage = () => {
  return (
    <>
      <Seo
        title="About Us | Excavation , Land leveling Contractors"
        description="SVB Infra Projects is a Bengaluru-based excavation and infrastructure contractor specializing in soil excavation, rock excavation, and site development works."
        path="/about-us"
      />
      <div className="flex flex-col ">
        <div
          className="flex flex-col gap-5  bg-no-repeat bg-cover bg-center
          min-h-screen justify-center"
          style={{
            backgroundImage: `url(${aboutBanner})`,
            // "url('/images/about-us/hero/aboutUs-hero-bgIMG.png')",
          }}
        >
          <h1 className="px-3 sm:px-5 xl:px-30 xl:text-6xl max-w-[90%]  2xl:max-w-[70%] lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold leading-tight text-white">
            <span className="sm:block inline text-primary mr-2 text-nowrap">
              SVB Infra
            </span>
            Building the Future with Experience and Excellence
          </h1>

          <p className="px-3 sm:px-5 xl:px-30 xl:text-xl lg:text-xl md:text-lg text-sm lg:max-w-[900px] md:max-w-[500px] leading-relaxed text-white">
            Providing fast, flexible and professional earthmoving services
            statewide since 2003
          </p>
          <div className="px-3 sm:px-5 xl:px-30 flex">
            <ButtonLink to="/contact" text="Contact Us" />
          </div>
        </div>
        <div className=" flex flex-col my-[70px] lg:my-[100px] xl:my-[120px] gap-30">
          <section
            className=" 
        px-3 sm:px-5 xl:px-30  gap-10 flex flex-col items-start "
          >
            <h3 className="text-[20px] lg:text-[32px] md:text-[30px] sm:text-[24px] border-b-2 border-b-primary font-semibold ">
              About our company
            </h3>
            <div className="flex flex-col lg:flex-row w-full gap-10">
              <div className="object-cover lg:min-w-[420px] lg:min-h-[420px] xl:min-w-[480px] xl:min-h-[480px]">
                <img src={bgIMG} width={1920} height={1920} loading="lazy" decoding="async" className="h-full w-full" alt="" />
              </div>
              <div className="flex flex-col gap-10">
                <div className="w-full flex flex-col gap-4 justify-start">
                  <h1
                    className="2xl:text-6xl 
                        xl:text-[58px] lg:text-[50px] md:text-5xl 
                         sm:text-4xl text-3xl font-bold 
                        leading-tight popins-noweight "
                  >
                    Proven, <br />
                    <span className="text-primary mr-2">Project,</span>
                    Experience
                  </h1>
                  <p
                    className="xl:text-xl text-[#4D4D4D]  w-full
                          lg:text-lg 
                        md:text-xl text-sm lg:max-w-[550px] xl:max-w-[700px] 
                        md:max-w-auto leading-relaxed  popins
                        "
                  >
                    <span className="font-semibold mr-2">
                      SVB Infra Projects
                    </span>
                    is a professionally managed infrastructure and earthwork
                    contracting company with over two decades of execution
                    experience. We specialize in large-scale excavation, land
                    development, rock excavation, soil retention and dewatering
                    works for industrial, commercial and infrastructure
                    projects.
                  </p>
                </div>
                <div className="w-full    items-center flex justify-between lg:justify-normal lg:gap-3 xl:gap-7 2xl:gap-5">
                  <div
                    className=" text-ink rounded-lg lg:w-fit  2xl:w-auto
        xl:px-2 xl:py-3 2xl:px-4 2xl:py-3 
        flex flex-col sm:gap-2 gap-1 items-center justify-center 
        lg:px-2 md:px-2
        px-1 py-2
        lg:w-max-none
        md:w-fit
        w-auto

        "
                  >
                    <h4
                      className="2xl:text-[32px] xl:text-[28px] lg:text-[24px]
            xl:font-semibold 
            md:text-4xl
            leading-none
            sm:text-[28px]
            text-[18px]
           font-semibold
            "
                    >
                      100+
                    </h4>
                    <p className=" 2xl:text-[16px] xl:text-[16px] lg:text-[14px] md:text-lg sm:text-[16px] text-[9px] text-center ">
                      Clients
                    </p>
                  </div>
                  <div className="lg:h-[70%] lg:w-0.5 md:min-h-18 md:w-1 w-0.5  h-12 bg-ink"></div>
                  <div
                    className=" text-ink rounded-lg lg:w-fit xl:w-[180px]  2xl:w-auto
        xl:px-2 xl:py-3 2xl:px-4 2xl:py-3 
        flex flex-col sm:gap-2 gap-1 items-center justify-center 
        lg:px-2 md:px-2
        px-1 py-2
        lg:w-max-none
        md:w-fit
        w-auto

        "
                  >
                    <h4
                      className="2xl:text-[32px] xl:text-[28px] lg:text-[24px]
            xl:font-semibold 
            md:text-4xl
            leading-none
            sm:text-[28px]
            text-[18px]
           font-semibold
            "
                    >
                      185+
                    </h4>
                    <p className=" 2xl:text-[16px] xl:text-[16px] lg:text-[14px] md:text-lg sm:text-[16px] text-[9px] text-center ">
                      Successful projects
                    </p>
                  </div>
                  <div className="lg:h-[70%] lg:w-0.5 md:min-h-18 md:w-1 w-0.5  h-12 bg-ink"></div>
                  <div
                    className=" text-ink rounded-lg lg:w-fit xl:w-fit  2xl:w-auto
        xl:px-2 xl:py-3 2xl:px-4 2xl:py-3 
        flex flex-col sm:gap-2 gap-1 items-center justify-center 
        lg:px-2 md:px-2
        
        px-1 py-2
        lg:w-max-none
        md:w-fit
        w-auto

        "
                  >
                    <h4
                      className="2xl:text-[32px] xl:text-[28px] lg:text-[24px]
            xl:font-semibold 
            md:text-4xl
            leading-none
            sm:text-[28px]
            text-[18px]
           font-semibold
            "
                    >
                      45+
                    </h4>
                    <p className=" 2xl:text-[16px] xl:text-[16px] lg:text-[14px] md:text-lg sm:text-[16px] text-[9px] text-center ">
                      Machines & Equipments
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div
            className="  
        px-3 sm:px-5 xl:px-30"
          >
            <AboutHighlights></AboutHighlights>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
