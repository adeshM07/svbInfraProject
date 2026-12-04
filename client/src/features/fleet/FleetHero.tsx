import VideoPlayer from "../../components/ui/VideoPlayer";
import React from "react";
import { motion } from "framer-motion";

const FleetHero = () => (
    <div className="relative w-full h-[45vh] md:h-[65vh] lg:h-[95vh] overflow-hidden flex place-items-center">
      {/* ===== VIDEO BACKGROUND ===== */}
      <VideoPlayer
        src="https://res.cloudinary.com/dkuwwakct/video/upload/v1768292134/ourFleetVideo_xhvgtx.mp4"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* ===== DARK OVERLAY (OPTIONAL BUT RECOMMENDED) ===== */}
      <div className="absolute inset-0 bg-black/40 z-10" />
      <div className="flex flex-col gap-7 lg:gap-8 lg:mx-auto mx-auto w-90 md:w-160 lg:w-200 xl:w-205.5">
        {/* Heading & Subtext */}
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <h1 className="px-2.5 md:px-0 lg:px-0 xl:px-0 fontMon text-white font-bold text-[1.5rem] md:text-[3rem] lg:text-[3.5rem] xl:text-[4rem] leading-tight z-100">
            Powering <span className="text-primary">Progress</span> with{" "}
            <br /> Modern Machinery
          </h1>

          <motion.p
            className="px-2.5 md:px-0 lg:px-0 xl:px-0 text-white popins text-[0.5rem] md:text-[1.2rem] lg:text-[1.2rem] xl:text-[1.3rem] z-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.5 }}
          >
                Equipped with advanced machinery, we deliver efficient,
                precise and dependable  results across all project
                scales.
              
            
          </motion.p>
        </motion.div>

        {/* Stats Box */}
        <motion.div
          className="px-2.5 md:px-0 lg:px-0 xl:px-0 w-full z-300 h-[7vh] md:h-24 lg:h-35 xl:h-[19vh] 2xl:h-[17vh] bg-white [@media(min-width:300px)_and_(max-width:410px)]:rounded-md rounded-xl lg:rounded-2xl flex justify-evenly place-items-center"
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
        >
          {[
            ["Total Machines", "45+ Machines"],
            ["Availability", "Immediate"],
            ["Fleet Diversity", "Heavy Machinery"],
            ["Successful Projects", "185+ Projects"],
          ].map(([title, value], i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col gap-[3px] md:gap-5 lg:gap-[20px] text-center">
                <p className="popins-noweight [@media(min-width:300px)_and_(max-width:410px)]:text-[0.5rem] text-[0.6rem] md:text-[0.8rem] lg:text-[1.3rem] xl:text-[1.1rem] font-semibold text-ink">
                  {title}
                </p>
                <p className="popins-noweight text-[0.4rem] md:text-[0.6rem] lg:text-[1rem] xl:text-[0.9rem] font-normal text-ink">
                  {value}
                </p>
              </div>
              {i < 3 && (
                <div className="w-[1px] h-[40px] lg:h-[70px] bg-ink" />
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </div>
);

export default FleetHero;
