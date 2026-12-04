import { motion } from "framer-motion";

const HseCommitment = () => (
    <div
      className="flex flex-col gap-7 lg:gap-10 mt-[70px] lg:my-[100px] mx-auto px-3 sm:px-5 xl:px-30"
    >
      {/* Section Heading */}
      <motion.p
        className="text-ink popins text-[1rem] md:text-[1.5rem] lg:text-[1.4rem] xl:text-[2rem] underline font-semibold decoration-primary underline-offset-8"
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
          className="fontMon text-ink font-bold text-[1.8rem] leading-9 md:text-[3rem] md:leading-16 lg:text-[3.5rem] lg:leading-18 xl:text-[4rem] xl:leading-19"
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
);

export default HseCommitment;
