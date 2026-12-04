import Marquee from "../../components/ui/Marquee";
import c1 from "../../assets/projects/globalCard1.webp";
import c2 from "../../assets/projects/globalCard2.webp";
import c3 from "../../assets/projects/globalCard3.webp";
import c4 from "../../assets/projects/globalCard4.webp";
import c5 from "../../assets/projects/globalCard5.png";
import c6 from "../../assets/projects/globalCard6.png";
import c7 from "../../assets/projects/globalCard7.png";
import c8 from "../../assets/projects/globalCard8.webp";
import c9 from "../../assets/projects/globalCard9.png";
import c10 from "../../assets/projects/globalCard10.webp";

const LatestProjects = () => (
    <section className="px-3 sm:px-5 xl:px-30 flex flex-col gap-12 overflow-hidden">
      <p className="fontMon text-[1.2rem] lg:text-[2rem] font-semibold underline decoration-primary underline-offset-8">
        Our Latest Projects
      </p>

      <div className="relative w-full overflow-hidden rounded-xl py-4">
        <Marquee duration={28} groupClassName="gap-[10px] pr-[10px] md:gap-[40px] md:pr-[40px] xl:gap-8 xl:pr-8">
          {[c1, c2, c3, c4, c5, c6, c7, c8, c9, c10].map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Project ${index + 1}`}
              className="shrink-0 w-[33.5vw] h-[20vh] sm:w-[170px] sm:h-fit md:w-[240px] lg:w-[230px] xl:h-70 2xl:w-[284px] 2xl:h-fit object-cover"
            />
          ))}
        </Marquee>
      </div>
    </section>
);

export default LatestProjects;
