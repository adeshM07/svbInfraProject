import { motion } from "framer-motion";
import { galleryImages } from "../../content/gallery";

const Gallery = () => (
    <section
      id="gallery"
      className="mx-auto px-3 sm:px-5 xl:px-30 flex flex-col gap-20"
    >
      {/* ===== HEADING ===== */}
      <motion.p
        className="fontMon text-[1.2rem] lg:text-[2rem] font-semibold underline decoration-primary underline-offset-8"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.4 }}
      >
        Gallery
      </motion.p>

      {/* ===== INTRO TEXT & COUNTER ===== */}

      <div className="flex w-full justify-between">
        {/* Left text */}
        <motion.div
          className="flex flex-col w-full [@media(min-width:500px)_and_(max-width:639px)]:w-[60%] md:w-[65%] lg:w-[70%] xl:w-[55%] gap-3"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <p className="fontMon text-ink font-bold [@media(min-width:500px)_and_(max-width:639px)]:text-[1.5rem] text-[2rem] leading-9 md:text-[2rem] md:leading-12 lg:text-[2.2rem] lg:leading-13 xl:text-[3.5rem] xl:leading-19">
            Our <span className="text-primary">Work,</span> <br />{" "}
            Captured in Action
          </p>
          <p className="[@media(min-width:500px)_and_(max-width:639px)]:text-[0.6rem] text-[1rem] md:text-[1.3rem] lg:text-[1rem] text-ink font-semibold">
            Explore our gallery to see SVB Infra Projects commitment to
            quality, precision and trusted execution in every project we
            deliver.
          </p>
        </motion.div>

        {/* Right stats */}
        <motion.div
          className="hidden [@media(min-width:500px)]:block flex flex-col place-items-center"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <p className="fontMon text-primary font-bold [@media(min-width:500px)_and_(max-width:639px)]:text-[1.5rem] text-[1rem] leading-8 md:text-[3rem] md:leading-16 lg:text-[3.5rem] lg:leading-18 xl:text-[4rem] xl:leading-19">
            45+
          </p>
          <p className="popins-bold text-ink [@media(min-width:500px)_and_(max-width:639px)]:text-[1rem] text-[0.6rem] md:text-[1.3rem] md:leading-7 lg:text-[1.5rem] lg:leading-8 xl:leading-11 xl:text-[2rem]">
            Total number <br /> of machinery
          </p>
        </motion.div>
      </div>

      {/* ===== GALLERY (ORIGINAL DESIGN KEPT) ===== */}
      <div className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
        {galleryImages.map((img, i) => (
          <motion.div
            key={i}
            className="break-inside-avoid overflow-hidden mb-4 rounded-lg"
          >
            <motion.img
              src={img.src}
              width={img.width}
              height={img.height}
              loading="lazy"
              decoding="async"
              alt={`Gallery ${i + 1}`}
              className="w-full rounded-lg object-cover hover:scale-[1.03] transition-transform duration-300"
            />
          </motion.div>
        ))}
      </div>
    </section>
);

export default Gallery;
