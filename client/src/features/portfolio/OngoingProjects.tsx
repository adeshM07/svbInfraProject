import { motion } from "framer-motion";
import c3 from "../../assets/projects/globalCard3.webp";
import onc1 from "../../assets/portfolio/ongoingCard.webp";

const OngoingProjects = () => (
    <section className="flex flex-col gap-8 lg:gap-8 px-3 sm:px-5 xl:px-30">
      <div className="flex flex-col gap-y-4 lg:flex-row lg:w-full lg:justify-between [@media(min-width:2500px)]:gap-90">
        {/* Left Side - Texts + Button */}
        <motion.div
          className="flex flex-col gap-3 lg:gap-[44px]"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.p
            className="fontMon text-[1.2rem] lg:text-[2rem] font-semibold underline decoration-primary underline-offset-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
          >
            Our Ongoing projects
          </motion.p>
          <div className="flex flex-col gap-4">
            <h1 className="fontMon text-ink font-bold text-[2rem] leading-10 md:text-[3rem] md:leading-16 lg:text-[2.5rem] lg:leading-14 xl:text-[3rem] xl:leading-14 2xl:text-[3.5rem] 2xl:leading-19">
              Innovation That <br /> Strengthens{" "}
              <br className="md:hidden lg:block" />{" "}
              <span className="text-primary">Infrastructure</span>
            </h1>

            <p className="text-ink popins text-[1rem] md:text-[1.2rem] lg:text-[1.2rem] xl:text-[1rem] 2xl:text-[1.3rem]">
              Experience our proven track record through our diverse
              portfolio.
            </p>
          </div>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          className="w-full lg:w-[70%] xl:w-[50%] 2xl:w-[45%]"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <div className="relative overflow-hidden rounded-xl flex lg:justify-between">
            {[onc1, c3].map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`Project ${index + 1}`}
                className="min-w-[30vw] h-[20vh] sm:min-w-[170px] sm:h-fit md:min-w-[240px] md:h-fit lg:min-w-[230px] lg:fit xl:w-70 xl:h-80 2xl:min-w-[284px] 2xl:h-fit object-cover"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
);

export default OngoingProjects;
