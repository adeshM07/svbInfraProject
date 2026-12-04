import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CtaBanner = () => (
    <div
      id="landing-contact"
      className="relative flex justify-evenly place-items-center z-200 text-white h-30 md:h-50 lg:h-70 xl:h-74 rounded-md"
    >
      <div className="">
        <p
          className="popins-bold text-[0.7rem] md:text-[1rem] lg:text-[1.3rem] xl:text-[2rem]"
        >
          Let's Build Your Next Project Together
        </p>
        <p
          className="fontMon font-bold md:text-[2.5rem] lg:text-[3.4rem] xl:text-[4rem]"
        >
          Contact Us!
        </p>
      </div>
      <Link to="/contact">
        <motion.button
          className="hover:cursor-pointer bg-primary z-999 rounded-md popins font-semibold text-[0.6rem] h-7 w-20 md:text-[1rem] md:h-9 md:w-35 lg:text-[1rem] lg:h-10 lg:w-42 xl:text-[1.3rem] xl:h-11.5 xl:w-43.5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Contact Now
        </motion.button>
      </Link>
    </div>
);

export default CtaBanner;
