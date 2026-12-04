import logo from "../../../assets/brand/svb_logo_footer.png";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { DownloadIcon } from "../../ui/icons";
import { brochure } from "../../../config/site";

const FooterBrand = () => (
    <div className="flex flex-col gap-7">
      <div className="relative w-24 h-9 sm:w-28 sm:h-11 md:w-32 md:h-12 lg:w-34.5 lg:h-13">
        <Link to="/">
          <img
            src={logo}
            loading="lazy"
            decoding="async"
            alt="svb-logo"
            className="object-contain"
          />
        </Link>
      </div>
      <p className="popins text-[#ECECEC] text-start md:text-[0.7rem] lg:text-[1rem] lg:text-start">
        At SVB Infra Projects, we are a trusted <br /> provider of
        comprehensive infrastructure <br /> solutions, specializing in
        earthmoving,
        <br /> land development, and project execution. <br /> Soil &
        Rock Excavation and Infrastructure <br /> Contractors serving
        Bengaluru, Penagunda, <br /> Sri Sathya Sai District, and Andhra
        Pradesh.
      </p>
      <motion.a
        href={brochure.href}
        download={brochure.fileName}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{
          scale: 1.05,
          boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="font-normal hidden md:flex text-white hover:text-black gap-2 items-center justify-center bg-primary md:bg-transparent w-[40vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[5vh] h-[5vh] md:w-[15vw] lg:h-[6vh] rounded-md md:border hover:bg-[#ffcf00] cursor-pointer text-[1rem]"
      >
        Brochure
        <motion.span whileHover={{ y: 2 }} transition={{ duration: 0.2 }}>
        <DownloadIcon className="text-[1rem]" />
      </motion.span>
      </motion.a>
    </div>
);

export default FooterBrand;
