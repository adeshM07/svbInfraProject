import { motion } from "framer-motion";
import type { ContentBlock } from "../../types";

const spring = { type: "spring" as const, stiffness: 80, damping: 15, delay: 0.25 };
const once = { once: true, amount: 0.4 };

// A photo with an overlapping card of bullet points. `reverse` puts the photo on the right.
type MediaBlockProps = ContentBlock & { reverse?: boolean; lazy?: boolean };

const MediaBlock = ({ image, title, points, reverse = false, lazy = true }: MediaBlockProps) => (
  <div
    className={`md:mx-0 py-5 md:py-0 w-full md:max-h-100 lg:max-h-100 2xl:max-h-110 gap-y-5 flex flex-col ${
      reverse ? "md:flex-row-reverse" : "md:flex-row"
    } rounded-lg place-items-center`}
  >
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={once}
      className="md:w-[50%] h-full"
    >
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        loading={lazy ? "lazy" : undefined}
        decoding={lazy ? "async" : undefined}
        className="w-full h-full rounded-lg"
        alt={title}
      />
    </motion.div>
    <div className={`h-full w-full md:w-[50%] ${reverse ? "md:-mr-[8%]" : "md:-ml-[8%]"} flex`}>
      <motion.div
        className={`text-ink ${reverse ? "z-300" : ""} popins md:h-[65%] lg:h-[70%] bg-white rounded-xl flex flex-col p-5 gap-3 lg:gap-5 shadow-[0_0_20px_rgba(0,0,0,0.4)] w-full`}
        initial={{ opacity: 0, x: reverse ? -120 : 120, y: -30 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        transition={spring}
        viewport={once}
      >
        <p className="text-primary text-[1rem] md:text-[0.9rem] lg:text-[1.3rem] 2xl:text-[2rem] font-semibold fontMon">
          {title}
        </p>
        <ul className="list-disc flex flex-col gap-2 pl-2 marker:text-xs popins text-[0.6rem] md:text-[0.6rem] lg:text-[0.9rem] 2xl:text-[1.4rem]">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </motion.div>
    </div>
  </div>
);

export default MediaBlock;
