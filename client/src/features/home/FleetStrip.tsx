import Marquee from "../../components/ui/Marquee";
import { fleetData } from "../../content/fleetStrip";
import ButtonLink from "../../components/ui/ButtonLink";

const FleetStrip = () => (
    <div className="flex flex-col gap-10 w-full">
      {/* Heading */}
      <div>
        <h3 className="text-[20px] sm:text-[24px] md:text-[30px] lg:text-[32px] border-b-2 border-primary inline font-semibold">
          Our Fleet
        </h3>
      </div>

      {/* Content Row */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Content */}
        <div className="xl:max-w-[640px] max-w-none w-full">
          <h2 className="xl:text-[50px] lg:text-[53px] md:text-5xl sm:text-4xl text-3xl font-bold leading-tight">
            Force Behind <br /> Every{" "}
            <span className="lg:inline inline text-primary">
              Foundation
            </span>
          </h2>

          <p className="mt-4 xl:text-xl lg:text-xl md:text-lg text-sm lg:max-w-[640px] max-w-none leading-relaxed">
            At SVB Infra Projects, our modern fleet includes robust
            earth-moving and material-handling machines such as JCB (3DX),
            Tata Hitachi EX-70, L & T Komatsu, Volvo EX-210, JCB 380 Xtra,
            along with 16 cum Bharat Benz & MAN dumpers, 18 cum AMW
            dumpers & 23 CUM TATA Prima Dumpers ensuring powerful
            performance and reliable support for every excavation and
            infrastructure task.
          </p>
          <div>
        <ButtonLink to="/our-fleet-2" text="Explore All" className="mt-10 lg:inline-block md:hidden hidden" />
      </div>
        </div>

        {/* Right Marquee */}
        <div className="relative w-full overflow-hidden">
          <Marquee duration={18} groupClassName="gap-10 pr-10">
            {fleetData.map((imageSrc, index) => (
              <div key={imageSrc} className="shrink-0">
                <img
                  src={imageSrc}
                  alt={`Fleet ${index + 1}`}
                  className="w-[220px] h-[260px] sm:w-[260px] sm:h-[300px] lg:w-[282px] lg:h-[324px] rounded-lg shadow-md object-cover"
                />
              </div>
            ))}
          </Marquee>
        </div>
        <div className="flex lg:hidden md:block block">
          <ButtonLink to="/our-fleet-2" text="Explore All" className="mt-0" />
        </div>
      </div>
    </div>
);

export default FleetStrip;
