import useIsNarrowerThan from "../../hooks/useMediaQuery";
import c1 from "../../assets/hse/hseCard1.webp";
import { motion } from "framer-motion";
import c2 from "../../assets/hse/hseCard2.webp";
import c3 from "../../assets/hse/hseCard3.webp";
import c4 from "../../assets/hse/hseCard4.webp";

const HseCards = () => {
  const isMobile = useIsNarrowerThan(740);

  return (
    isMobile ? (
      <motion.div
        className="relative w-full overflow-hidden -mt-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="flex animate-scroll gap-[2px] lg:gap-[24px] min-w-full">
          <img
            src={c1}
            alt="Safety signage: visual reminders for site safety compliance"
            className="max-w-[47vw] max-h-[30vh] lg:w-[18vw] lg:h-[47vh] flex-shrink-0 scale-3d"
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
        className="relative w-full overflow-hidden -mt-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="flex justify-center gap-[2px] lg:gap-[3px] xl:gap-[1rem] 2xl:gap-[1.5rem] min-w-full">
          <img
            src={c1}
            alt="Safety signage: visual reminders for site safety compliance"
            className="w-[47vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[25vh] h-[30vh] md:w-[25vw] md:h-[17vh] xl:w-[21vw] xl:h-[52vh] 2xl:w-[18vw] lg:w-[25vw] lg:h-[30vh] 2xl:h-[47vh] flex-shrink-0 scale-3d"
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
    )
  );
};

export default HseCards;
