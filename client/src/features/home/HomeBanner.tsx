import ButtonLink from "../../components/ui/ButtonLink";

const HomeBanner = () => (
    <div
      className="w-full [@media(min-width:650px)_and_(max-width:1200px)]:h-[94vh] h-[75vh] md:h-[45vh] lg:h-[88vh] transition-all duration-700 px-3 sm:px-5 xl:px-30"
    >
      <div
        className="flex flex-col justify-center w-full"
      >
        {/* Text Block */}
        <div className="flex flex-col gap-5">
          <h2 className="text-white xl:text-6xl lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold leading-tight">
            Building with
            <span className="sm:block ml-2 sm:ml-0 inline text-primary">
              Precision and Reliability
            </span>
          </h2>

          <p className="xl:text-xl lg:text-xl md:text-lg text-sm lg:max-w-[700px] md:max-w-[500px] leading-relaxed text-white">
            Delivering reliable infrastructure solutions with modern
            machinery and expert execution.
          </p>
          <div className="flex">
            <ButtonLink to="/our-fleet-2" text="See Our Fleet" />
          </div>
        </div>
      </div>
    </div>
);

export default HomeBanner;
