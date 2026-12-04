import React from "react";
import "../CSS/HSE.css";
import "../App.css";
import "../CSS/Landing.css";
import Seo from "../component/common/Seo";
import c1 from "../assets/hseCard1.webp";
import { motion } from "framer-motion";
import c2 from "../assets/hseCard2.webp";
import c3 from "../assets/hseCard3.webp";
import c4 from "../assets/hseCard4.webp";
import ic1 from "../assets/infoCardIMG1.webp";
import ic2 from "../assets/infoCardIMG2.webp";
import { useState, useEffect } from "react";

const HSE = () => {
  const [isMobile, setIsMobile] = useState(false);

  const handleResize = () => {
    const width = window.innerWidth;

    if (width < 740) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  };

  useEffect(() => {
    handleResize(); // Run once when mounted
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
      <Seo
        title="Health, Safety & Environmental Practices | SVB Infra Projects"
        description="SVB Infra Projects follows disciplined health, safety, and environmental practices with strong focus on quality control, risk management, and safe site execution."
        path="/hse"
      />
      <div className="">
        <div
          className="relative  overflow-hidden [@media(min-width:300px)_and_(max-width:400px)]:h-[55vh] h-[50vh]  md:h-[45vh] lg:h-[70vh] xl:h-screen w-full"
          id="hseBanner"
        >
          <div
            className=" mx-auto
        px-3 sm:px-5 xl:px-30 flex flex-col gap-[20px] lg:gap-[12px] pt-[80px] lg:pt-[195px]"
          >
            {/* Animated Title */}
            <motion.h1
              className="text-primary xl:text-6xl lg:text-5xl md:text-5xl sm:text-4xl text-3xl font-bold leading-tight"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
            >
              Health, Safety & Environmental <br />
              <span className="text-white">Practices</span>
            </motion.h1>

            {/* Animated Description */}
            <motion.p
              className="xl:text-xl lg:text-xl md:text-lg text-sm lg:max-w-[700px] md:max-w-[500px] leading-relaxed text-white hseBannerDesc"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.5 }}
            >
              Delivering infrastructure that’s safe,
              <br className="lg:hidden" /> responsible and built for the
              <br className="hidden lg:block" /> future.
            </motion.p>
          </div>
        </div>

        {isMobile ? (
          <motion.div
            className="relative w-full overflow-hidden -mt-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="flex animate-scroll  gap-[2px] lg:gap-[24px] min-w-full">
              <img
                src={c1}
                alt="Safety signage: visual reminders for site safety compliance"
                className="max-w-[47vw]  max-h-[30vh] lg:w-[18vw] lg:h-[47vh] flex-shrink-0 scale-3d"
              />
              <img
                src={c2}
                alt="Protective gear: mandatory PPE for every employee"
                className="w-[47vw] h-[30vh] lg:w-[18vw] lg:h-[47vh] flex-shrink-0 scale-3d"
              />
              <img
                src={c3}
                alt="Site supervision: on-site monitoring and guidance"
                className="w-[47vw] h-[30vh] lg:w-[18vw] lg:h-[47vh] flex-shrink-0 scale-3d"
              />
              <img
                src={c4}
                alt="Team safety: encouraging proactive safety actions"
                className="w-[47vw] h-[30vh] lg:w-[18vw] lg:h-[47vh] flex-shrink-0 scale-3d"
              />
              <img
                src={c1}
                alt="Safety signage: visual reminders for site safety compliance"
                className="w-[47vw] h-[30vh] lg:w-[18vw] lg:h-[47vh] flex-shrink-0 scale-3d"
              />
              <img
                src={c2}
                alt="Protective gear: mandatory PPE for every employee"
                className="w-[47vw] h-[30vh] lg:w-[18vw] lg:h-[47vh] flex-shrink-0 scale-3d"
              />
              <img
                src={c3}
                alt="Site supervision: on-site monitoring and guidance"
                className="w-[47vw] h-[30vh] lg:w-[18vw] lg:h-[47vh] flex-shrink-0 scale-3d"
              />
              <img
                src={c4}
                alt="Team safety: encouraging proactive safety actions"
                className="w-[47vw] h-[30vh] lg:w-[18vw] lg:h-[47vh] flex-shrink-0 scale-3d"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="relative w-full overflow-hidden  -mt-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="flex justify-center gap-[2px] lg:gap-[3px] xl:gap-[1rem] 2xl:gap-[1.5rem] min-w-full">
              <img
                src={c1}
                alt="Safety signage: visual reminders for site safety compliance"
                className="w-[47vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[25vh] h-[30vh] md:w-[25vw] md:h-[17vh] xl:w-[21vw] xl:h-[52vh] 2xl:w-[18vw] lg:w-[25vw]  lg:h-[30vh] 2xl:h-[47vh] flex-shrink-0 scale-3d"
              />
              <img
                src={c2}
                alt="Protective gear: mandatory PPE for every employee"
                className="w-[47vw] h-[30vh] [@media(min-width:650px)_and_(max-width:1200px)]:h-[25vh] md:w-[25vw] md:h-[17vh] xl:w-[21vw] xl:h-[52vh] 2xl:w-[18vw] lg:w-[25vw] lg:h-[47vh] 2xl:h-[47vh] flex-shrink-0 scale-3d"
              />
              <img
                src={c3}
                alt="Site supervision: on-site monitoring and guidance"
                className="w-[47vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[25vh] h-[30vh] md:w-[25vw] md:h-[17vh] xl:w-[21vw] xl:h-[52vh] 2xl:w-[18vw] lg:w-[25vw] lg:h-[47vh] 2xl:h-[47vh] flex-shrink-0 scale-3d"
              />
              <img
                src={c4}
                alt="Team safety: encouraging proactive safety actions"
                className="w-[47vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[25vh] h-[30vh] md:w-[25vw] md:h-[17vh] xl:w-[21vw] xl:h-[52vh] 2xl:w-[18vw] lg:w-[25vw] lg:h-[47vh] 2xl:h-[47vh] flex-shrink-0 scale-3d"
              />
            </div>
          </motion.div>
        )}

        <div
          className="flex flex-col gap-7 lg:gap-10 mt-[70px] lg:my-[100px]  mx-auto
        px-3 sm:px-5 xl:px-30"
        >
          {/* Section Heading */}
          <motion.p
            className="text-ink popins text-[1rem] md:text-[1.5rem] lg:text-[1.4rem] xl:text-[2rem]  underline font-semibold decoration-primary underline-offset-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
          >
            Our Commitment to HSE
          </motion.p>

          {/* Title + Description */}
          <motion.div
            className="flex flex-col gap-2 lg:gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.2 },
              },
            }}
          >
            {/* Main Title */}
            <motion.p
              className="fontMon text-ink font-bold text-[1.8rem] leading-9 md:text-[3rem] md:leading-16 lg:text-[3.5rem] lg:leading-18  xl:text-[4rem] xl:leading-19"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Your Safety, <span className="text-primary">Our</span> Priority.
            </motion.p>

            {/* Description */}
            <motion.p
              className="text-ink popins text-[0.7rem] md:text-[1.2rem] lg:text-[1.2rem] xl:text-[1.2rem]"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              At SVB Infra Projects, health, safety and environmental protection
              are at the core of everything we do.
            </motion.p>
          </motion.div>
        </div>

        <div
          className="  mx-auto
        px-3 sm:px-5 xl:px-30  w-full flex flex-col place-items-center gap-[27px] my-14 md:gap-[150px] lg:gap-[150px] lg:my-[81px] xl:gap-[120px] [@media(min-width:1600px)]:gap-[190px] xl:mb-30"
        >
          <div className=" md:mx-0 py-5 md:py-0  w-full  md:max-h-100 lg:max-h-100  2xl:max-h-110 gap-y-5 flex flex-col md:flex-row  rounded-lg place-items-center">
            {/* ===== IMAGE (Fades In Smoothly) ===== */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
              className="md:w-[50%] h-full"
            >
              <img
                src={ic1}
                width={1400}
                height={933}
                loading="lazy"
                decoding="async"
                className="w-full h-full rounded-lg"
                alt="Commitment to health & safety"
              />
            </motion.div>
            <div className=" h-full w-full  md:w-[50%] md:-ml-[8%]  flex ">
              {/* Title (Spring Entry From Right + Slight Down) */}

              {/* List (Spring Entry With Slight Delay, Same Direction) */}
              <motion.div
                id="HSEUL"
                className="text-ink popins md:h-[65%] lg:h-[70%] bg-white rounded-xl flex flex-col p-5 gap-3 lg:gap-5  shadow-[0_0_20px_rgba(0,0,0,0.4)] w-full"
                initial={{ opacity: 0, x: 120, y: -30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 15,
                  delay: 0.25,
                }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <p className="text-primary text-[1rem] md:text-[0.9rem] lg:text-[1.3rem] 2xl:text-[2rem] font-semibold fontMon">
                  Commitment to health & safety
                </p>
                <div className="flex flex-col pl-2 marker:text-xs gap-2  popins text-[0.6rem] md:text-[0.6rem] lg:text-[0.9rem] 2xl:text-[1.4rem]">
                  <li className="">Setting out of corner benchmarks</li>
                  <li className="">Surveying ground levels</li>
                  <li className="">Surveying top levels</li>
                  <li className="">Excavation to approved depth</li>
                  <li className="">Dressing of loose soil</li>
                  <li className="">Making up to the cut-off level</li>
                </div>
              </motion.div>
            </div>
          </div>
          <div className=" md:mx-0 py-5 md:py-0  w-full  md:max-h-100 lg:max-h-100  2xl:max-h-110 gap-y-5 flex flex-col md:flex-row-reverse  rounded-lg place-items-center">
            {/* ===== IMAGE (Fades In Smoothly) ===== */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
              className="md:w-[50%] h-full"
            >
              <img
                src={ic2}
                width={1400}
                height={987}
                loading="lazy"
                decoding="async"
                className="w-full h-full rounded-lg"
                alt="Commitment to health & safety"
              />
            </motion.div>
            <div className=" h-full w-full  md:w-[50%] md:-mr-[8%]  flex ">
              {/* Title (Spring Entry From Right + Slight Down) */}

              {/* List (Spring Entry With Slight Delay, Same Direction) */}
              <motion.div
                id="HSEUL"
                className="text-ink z-300 popins md:h-[65%] lg:h-[70%] bg-white rounded-xl flex flex-col p-5 gap-3 lg:gap-5  shadow-[0_0_20px_rgba(0,0,0,0.4)] w-full"
                initial={{ opacity: 0, x: -120, y: -30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 15,
                  delay: 0.25,
                }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <p className="text-primary text-[1rem] md:text-[0.9rem] lg:text-[1.3rem] 2xl:text-[2rem] font-semibold fontMon">
                  Monitoring & risk management
                </p>
                <div className="flex flex-col   gap-2 pl-2 marker:text-xs  popins text-[0.6rem] md:text-[0.6rem] lg:text-[0.9rem] 2xl:text-[1.4rem]">
                  <li className="">
                    Continuous monitoring to ensure a safe environment.
                  </li>
                  <li className="">
                    Health and Safety Managers oversee site operations.
                  </li>
                  <li className="">
                    Inspections and talks promote safety awareness.
                  </li>
                  <li className="">
                    Real-time risk assessments identify hazards early.
                  </li>
                  <li className="">
                    We take corrective actions promptly to ensure safety.
                  </li>
                </div>
              </motion.div>
            </div>
          </div>
          <div className=" md:mx-0 py-5 md:py-0  w-full  md:max-h-100 lg:max-h-100  2xl:max-h-110 gap-y-5 flex flex-col md:flex-row  rounded-lg place-items-center">
            {/* ===== IMAGE (Fades In Smoothly) ===== */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
              className="md:w-[50%] h-full"
            >
              <img
                src={ic1}
                width={1400}
                height={933}
                loading="lazy"
                decoding="async"
                className="w-full h-full rounded-lg"
                alt="Commitment to health & safety"
              />
            </motion.div>
            <div className=" h-full w-full  md:w-[50%] md:-ml-[8%]  flex ">
              {/* Title (Spring Entry From Right + Slight Down) */}

              {/* List (Spring Entry With Slight Delay, Same Direction) */}
              <motion.div
                id="HSEUL"
                className="text-ink popins md:h-[65%] lg:h-[70%] bg-white rounded-xl flex flex-col p-5 gap-3 lg:gap-5  shadow-[0_0_20px_rgba(0,0,0,0.4)] w-full"
                initial={{ opacity: 0, x: 120, y: -30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 15,
                  delay: 0.25,
                }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <p className="text-primary text-[1rem] md:text-[0.9rem] lg:text-[1.3rem] 2xl:text-[2rem] font-semibold fontMon">
                  Certified Equipment operators
                </p>
                <div className="flex pl-2 marker:text-xs flex-col gap-2 pl-2 marker:text-xs  popins text-[0.6rem] md:text-[0.6rem] lg:text-[0.9rem] 2xl:text-[1.4rem]">
                  <li>Certified operators handle machinery safely.</li>
                  <li>Training keeps operators updated on safety.</li>
                  <li>Third-party inspections ensure compliance.</li>
                  <li>Measures maintain safe, smooth operations.</li>
                </div>
              </motion.div>
            </div>
          </div>
          <div className=" md:mx-0 py-5 md:py-0  w-full  md:max-h-100 lg:max-h-100  2xl:max-h-110 gap-y-5 flex flex-col md:flex-row-reverse  rounded-lg place-items-center">
            {/* ===== IMAGE (Fades In Smoothly) ===== */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
              className="md:w-[50%] h-full"
            >
              <img
                src={ic2}
                width={1400}
                height={987}
                loading="lazy"
                decoding="async"
                className="w-full h-full rounded-lg"
                alt="Commitment to health & safety"
              />
            </motion.div>
            <div className=" h-full w-full  md:w-[50%] md:-mr-[8%]  flex ">
              {/* Title (Spring Entry From Right + Slight Down) */}

              {/* List (Spring Entry With Slight Delay, Same Direction) */}
              <motion.div
                id="HSEUL"
                className="text-ink z-300 popins md:h-[65%] lg:h-[70%] bg-white rounded-xl flex flex-col p-5 gap-3 lg:gap-5  shadow-[0_0_20px_rgba(0,0,0,0.4)] w-full"
                initial={{ opacity: 0, x: -120, y: -30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 15,
                  delay: 0.25,
                }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <p className="text-primary text-[1rem] md:text-[0.9rem] lg:text-[1.3rem] 2xl:text-[2rem] font-semibold fontMon">
                  Compliance & Adaptability
                </p>
                <div className="flex pl-2 marker:text-xs flex-col gap-2  popins text-[0.6rem] md:text-[0.6rem] lg:text-[0.9rem] 2xl:text-[1.4rem]">
                  <li>Follow site HSE guidelines and safety policies.</li>
                  <li>Audits ensure legal and operational compliance.</li>
                  <li>Teams adapt to changing site conditions.</li>
                  <li>
                    Practices ensure safe, efficient, risk-free operations.
                  </li>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HSE;
