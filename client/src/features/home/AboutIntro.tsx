import VideoPlayer from "../../components/ui/VideoPlayer";
import { cardData } from "../../content/stats";
import StatCard from "./StatCard";
import ButtonLink from "../../components/ui/ButtonLink";

const AboutIntro = () => (
    <div className="flex flex-col gap-10">
      <div
        className="flex flex-col gap-6 text-lg leading-relaxed text-gray lg:flex-row lg:gap-[40px]"
      >
        {/* Left Column – Video */}
        <div
          className="w-full overflow-hidden rounded-xl 2xl:min-h-[620px] 2xl:min-w-[620px] xl:min-h-[580px] xl:min-w-[580px] lg:min-h-[480px] lg:min-w-[480px] md:min-h-[200px] md:h-auto sm:h-[550px] h-[400px]"
        >
          <VideoPlayer
            className="w-full h-full object-cover lg:scale-[1.16] rounded-xl lg:translate-y-[50px] lg:translate-x-[30px]"
            src="https://res.cloudinary.com/dkuwwakct/video/upload/v1768290441/boxVideoTrimmed_nlhwd1.mov"
          />
        </div>

        <div
          className="w-full flex flex-col gap-6 justify-start"
        >
          {/* Your content here */}
          <h2
            className="lg:block px-2.5 py-3 bg-white rounded-bl-lg 2xl:text-6xl xl:text-[58px] lg:text-[56px] md:text-5xl md:mr-4 sm:text-4xl text-2xl font-bold leading-tight z-300 lg:rounded-tl-lg lg:right-auto md:right-0 md:rounded-tr-lg sm:-mt-25 lg:-mt-4 lg:-ml-60 sm:right-0 sm:rounded-tr-lg right-0 -mt-24 md:-mt-30 rounded-tr-lg lg:w-auto w-fit"
          >
            Great Relationships, <br />
            Greater <span className="text-primary">Infrastructure</span>
          </h2>

          <p
            className="w-full mt-0 lg:text-xl md:text-lg text-sm lg:max-w-[700px] md:max-w-auto leading-relaxed"
          >
            SVB Infra Projects is a professionally managed infrastructure
            and earthwork contracting company with over two decades of
            execution experience. We specialize in large-scale soil and
            rock excavation, land development, soil retention, and
            dewatering works, delivering reliable, safe, and efficient
            solutions for industrial, commercial, and infrastructure
            projects across Bengaluru and Andhra Pradesh.
          </p>

          <div className="items-center sm:justify-between md:justify-start justify-start gap-2 xl:hidden 2xl:flex lg:hidden md:flex sm:flex flex">
            {cardData.map((card, index) => (
              <StatCard
                number={card.number}
                label={card.label}
                key={index}
              />
            ))}
          </div>
          <div className="flex justify-end">
            <ButtonLink to="/about-us" text={"Know More"} />
          </div>

        </div>
      </div>
      <div className="items-center justify-start gap-2 xl:flex 2xl:hidden hidden lg:flex md:hidden sm:hidden flex-nowrap sm:flex-nowrap">
        {cardData.map((card, index) => (
          <StatCard
            number={card.number}
            label={card.label}
            key={index}
          />
        ))}
      </div>
    </div>
);

export default AboutIntro;
