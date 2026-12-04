import { motion } from "framer-motion";

const HighlightsIntro = () => (
    <motion.div
      className="flex flex-col gap-6 md:gap-10 w-fit items-start"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <h3 className="text-[20px] inline lg:text-[32px] md:text-[30px] sm:text-[24px] border-b-2 border-b-primary font-semibold">
        Why Choose Us
      </h3>

      <div className="flex flex-col gap-4">
        <p
          className="text-ink xl:text-6xl lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold leading-tight"
        >
          Trusted
          <span className="text-primary ml-2 mr-2 sm:mr-4">
            Infrastructure  Execution
          </span>
          Partner
        </p>

        <p className="xl:text-xl lg:text-xl md:text-lg text-sm leading-relaxed text-ink">
          Backed by strong technical expertise and hands-on site knowledge,
          SVB Infra Projects delivers dependable excavation and site
          development solutions under complex ground conditions and tight
          timelines. Our focus on safety, quality, and execution discipline
          enables us to support large-scale projects with confidence and
          consistency. Operating across Karnataka and Andhra Pradesh, we
          partner with developers, EPC contractors and industrial clients to
          build strong foundations for future infrastructure.
        </p>
      </div>
    </motion.div>
);

export default HighlightsIntro;
