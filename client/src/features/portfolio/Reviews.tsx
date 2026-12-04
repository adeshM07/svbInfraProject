import useIsNarrowerThan from "../../hooks/useMediaQuery";
import { motion } from "framer-motion";
import star from "../../assets/portfolio/star.png";
import reviewsIMG from "../../assets/portfolio/potfolioReviewIMG.webp";

const Reviews = () => {
  const isMobile = useIsNarrowerThan(740);

  return (
    <>
      <p className="px-3 sm:px-5 xl:px-30 fontMon text-[1.2rem] lg:text-[2rem] font-semibold underline decoration-primary underline-offset-8">
      Reviews and Ratings
    </p>
    <div className="flex flex-col lg:flex-row w-full xl:h-100 2xl:h-110 gap-y-15 justify-between mx-auto px-3 sm:px-5 xl:px-30">
      {/* Left Side - Texts + Button */}
      <motion.div
        className="flex flex-col gap-5 w-full lg:w-[50%] xl:w-[45%] 2xl:w-[50%]"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <p className="fontMon text-ink font-bold text-[2rem] leading-9 md:text-[3rem] md:leading-16 lg:text-[3rem] lg:leading-15 xl:text-[3rem] 2xl:text-[3.5rem] xl:leading-18">
          Industry{" "}
          <span className="text-primary">
            Trusted <br className="" /> Feedback
          </span>
        </p>

        <p className="text-[#4D4D4D] text-justify popins text-[1rem] md:text-[1.2rem] lg:text-[1rem] xl:text-[1rem] 2xl:text-[1.3rem]">
          Real feedback from clients who rely on our expertise for
          excavation, rock work, soil retention and dewatering services.
          Every rating reflects our dedication to quality and reliability.
        </p>

        <div className="flex gap-4">
          <img
            src={star}
            alt=""
            className="w-10 h-10 md:w-15 md:h-15 lg:w-17 lg:h-17 xl:w-20 xl:h-20"
          />
          <img
            src={star}
            alt=""
            className="w-10 h-10 md:w-15 md:h-15 lg:w-17 lg:h-17 xl:w-20 xl:h-20"
          />
          <img
            src={star}
            alt=""
            className="w-10 h-10 md:w-15 md:h-15 lg:w-17 lg:h-17 xl:w-20 xl:h-20"
          />
          <img
            src={star}
            alt=""
            className="w-10 h-10 md:w-15 md:h-15 lg:w-17 lg:h-17 xl:w-20 xl:h-20"
          />
          <img
            src={star}
            alt=""
            className="w-10 h-10 md:w-15 md:h-15 lg:w-17 lg:h-17 xl:w-20 xl:h-20"
          />
        </div>
      </motion.div>

      {/* Right Side - Image */}
      {isMobile ? (
        <div
          className=""
        >
          <img alt="Customer satisfaction rating" src={reviewsIMG} width={2320} height={1682} loading="lazy" decoding="async" className="h-full w-full" />
        </div>
      ) : (
        <motion.div
          className=""
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <img alt="Customer satisfaction rating" src={reviewsIMG} width={2320} height={1682} loading="lazy" decoding="async" className="lg:w-[40vw] h-full" />
        </motion.div>
      )}
    </div>
    </>
  );
};

export default Reviews;
