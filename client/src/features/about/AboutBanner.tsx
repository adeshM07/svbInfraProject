import ButtonLink from "../../components/ui/ButtonLink";
import aboutBanner from "../../assets/about/aboutBannerIMG.webp";

const AboutBanner = () => (
    <div
      className="flex flex-col gap-5 bg-no-repeat bg-cover bg-center min-h-screen justify-center"
      style={{
        backgroundImage: `url(${aboutBanner})`,
        // "url('/images/about-us/hero/aboutUs-hero-bgIMG.png')",
      }}
    >
      <h1 className="px-3 sm:px-5 xl:px-30 xl:text-6xl max-w-[90%] 2xl:max-w-[70%] lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold leading-tight text-white">
        <span className="sm:block inline text-primary mr-2 text-nowrap">
          SVB Infra
        </span>
        Building the Future with Experience and Excellence
      </h1>

      <p className="px-3 sm:px-5 xl:px-30 xl:text-xl lg:text-xl md:text-lg text-sm lg:max-w-[900px] md:max-w-[500px] leading-relaxed text-white">
        Providing fast, flexible and professional earthmoving services
        statewide since 2003
      </p>
      <div className="px-3 sm:px-5 xl:px-30 flex">
        <ButtonLink to="/contact" text="Contact Us" />
      </div>
    </div>
);

export default AboutBanner;
