import { motion } from "framer-motion";

const HseHero = () => (
    <div
      className="relative overflow-hidden [@media(min-width:300px)_and_(max-width:400px)]:h-[55vh] h-[50vh] md:h-[45vh] lg:h-[70vh] xl:h-screen w-full"
      id="hseBanner"
    >
      <div
        className="mx-auto px-3 sm:px-5 xl:px-30 flex flex-col gap-[20px] lg:gap-[12px] pt-[80px] lg:pt-[195px]"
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
);

export default HseHero;
