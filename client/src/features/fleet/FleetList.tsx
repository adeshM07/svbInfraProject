import useIsNarrowerThan from "../../hooks/useMediaQuery";
import { motion } from "framer-motion";
import { cardDetails } from "../../content/fleet";

const FleetList = () => {
  const isMobile = useIsNarrowerThan(740);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="overflow-hidden bg-white py-10 md:py-20 flex flex-col gap-10"
    >
      {/* Section Title */}
      <motion.div
        className="px-3 sm:px-5 xl:px-30 flex flex-col gap-2 w-fit"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <p className="text-ink text-[1.4rem] md:text-[1.4rem] lg:text-[1.6rem] font-semibold underline decoration-primary underline-offset-8 mb-6">
          Our Powerful Machines
        </p>

        <div>
          <p className="popins-bold text-[1.6rem] md:text-[3rem] lg:text-[4rem] md:leading-14 lg:leading-[69px]">
            Power, Precision and <br /> Performance -{" "}
            <span className="text-primary">All in One Fleet.</span>
          </p>
          {isMobile ? (
            <p className="text-ink text-[0.8rem]">
              A fleet engineered for strength, accuracy, and <br />{" "}
              unmatched efficiency. Fleet deployed as per project scale and execution requirement
            </p>
          ) : (
            <p className="text-ink md:text-[1.4rem] lg:text-[1rem]">
              A fleet engineered for strength, accuracy, and unmatched
              efficiency. Fleet deployed as per project scale and execution requirement
            </p>
          )}
        </div>
      </motion.div>

      {/* Cards */}
      <motion.div 
      //
      className="mx-auto px-3 sm:px-5 xl:px-30 gap-y-10 flex flex-wrap w-full justify-evenly md:justify-between lg:justify-evenly xl:justify-between"
       >
        {cardDetails.map((item, index) => (
          <motion.div
            key={index}
            className="shadow-[0_0_20px_rgba(0,0,0,0.3)] rounded-lg flex flex-col gap-3 md:gap-6 lg:gap-4 md:w-85 p-3 w-full md:min-h-90 lg:p-5 lg:w-100 lg:h-100 xl:w-80 xl:h-85 2xl:gap-4 2xl:p-5 2xl:w-95 2xl:h-93"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: index * 0.1,
              ease: "easeOut",
            }}
          >
            <motion.img
              src={item.img}
              loading="lazy"
              decoding="async"
              alt={item.title}
              className="w-full h-[70%] md:w-full md:h-[70%] lg:h-55 lg:w-90 xl:w-85 xl:h-56.5"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            />
            <div className="flex flex-col gap-2 xl:gap-1 2xl:gap-2">
              <p className="text-ink text-[1.5rem] md:text-[1.5rem] lg:text-[1.5rem] xl:text-[1.3rem] 2xl:text-[1.5rem] font-semibold fontMon">
                {item.title}
              </p>
              <p className="text-[1rem] text-[#4D4D4D] md:text-[1rem] lg:text-[1rem] xl:text-[0.8rem] 2xl:text-[1rem] popins">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default FleetList;
