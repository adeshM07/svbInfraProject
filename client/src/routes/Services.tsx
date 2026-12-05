import Responsive from "../components/mobile/Responsive";
import MobileServices from "../features/services/mobile/MobileServices";
import { motion } from "framer-motion";
import { serviceCards } from "../content/services";
import Seo from "../components/layout/Seo";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <>
      <Seo
        title="Excavation, Rock Cutting & Dewatering Services | SVB"
        description="See our four services: soil excavation, rock excavation, soil retention and dewatering for industrial, commercial and infrastructure projects."
        path="/services"
      />
      <Responsive
        mobile={<MobileServices />}
        desktop={
          <>
      <div className="w-full">
        {/* ===== BANNER SECTION ===== */}
        <div
          id="serviceBanner"
          className="relative overflow-hidden w-full [@media(min-width:300px)_and_(max-width:400px)]:min-h-[50vh] min-h-[45vh] md:min-h-[45vh] lg:min-h-[50vh] xl:min-h-[95vh] flex flex-col"
        >
          <div className="flex flex-col gap-4 pt-[30%] md:pt-[12%]">
            {/* Heading Animation */}
            <motion.h1
              className="text-white px-3 sm:px-5 xl:px-30 xl:text-6xl lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold leading-tight"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
            >
              Your Trusted Partner for Excavation &{" "}
              <br className="hidden sm:block" />
              <span className="text-primary">Infrastructure Execution</span>
            </motion.h1>

            {/* Subtext Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <p
                className="px-3 sm:px-5 xl:px-30 xl:text-xl lg:text-xl md:text-lg text-sm lg:max-w-[1000px] md:max-w-[700px] leading-relaxed text-white hseBannerDesc"
              >
                Delivering top-quality machinery and equipment to ensure every
                project runs smoothly, safely, and efficiently.
              </p>
            </motion.div>
          </div>
        </div>

        {/* ===== SERVICE CARDS ===== */}
        <motion.div
          className="mx-auto px-3 sm:px-5 xl:px-30 w-fit flex flex-col gap-6 lg:gap-10 py-5 md:py-0 [@media(min-width:650px)_and_(max-width:1200px)]:-mt-[140px] md:-mt-[150px] lg:-mt-[150px] xl:-mt-[130px] pb-20 w-full"
        >
          {/* Section Heading */}
          <motion.p
            className="font-semibold text-black md:text-white text-[1rem] md:text-[1.4rem] lg:text-[1.4rem] 2xl:text-[2rem] underline decoration-primary underline-offset-8"
          >
            Our Services
          </motion.p>
          <div className="flex flex-col md:flex-row justify-evenly w-full">
            {serviceCards.map((service) => (
              <div key={service.id}>
                <Link to={service.path}>
                  <img src={service.card} className="xl:w-67 xl:h-80 2xl:w-71 2xl:h-86 object-cover" alt={service.name} />
                </Link>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
          </>
        }
      />
    </>
  );
};

export default Services;
