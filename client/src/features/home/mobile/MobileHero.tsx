import { ChevronDown } from "lucide-react";
import VideoPlayer from "../../../components/ui/VideoPlayer";
import useScrollProgress from "../../../hooks/useScrollProgress";

// Full-screen video fixed behind the first screen of the phone home page.
const MobileHero = () => {
  const progress = useScrollProgress();
  const atStart = progress <= 0.04;

  return (
    <div className="fixed inset-x-0 top-0 -z-10 h-[100lvh] overflow-hidden bg-black">
      <VideoPlayer
        src="https://res.cloudinary.com/dkuwwakct/video/upload/v1768290494/LandingVideoTrimmed_ovxi4q.mp4"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* keeps the header and title readable, then darkens as the next section arrives */}
      <div className="absolute inset-0 bg-linear-to-b from-black/45 via-transparent to-black/60" />
      <div className="absolute inset-0 bg-black" style={{ opacity: Math.min(progress * 1.3, 0.65) }} />

      <div className="relative h-[100svh]">
        <h1
          className={`fontMon absolute inset-x-5 bottom-28 text-[44px] font-extrabold leading-[1.08] text-white transition-all duration-500 ease-out ${
            atStart ? "translate-y-0 opacity-100" : "-translate-y-16 opacity-0"
          }`}
        >
          Total
          <br />
          <span className="text-primary">Excavation Solutions</span>
        </h1>

        <div
          aria-hidden="true"
          className={`popins absolute inset-x-0 bottom-5 flex flex-col items-center text-white transition-opacity duration-300 ${atStart ? "opacity-90" : "opacity-0"}`}
        >
          <span className="flex animate-bounce flex-col items-center gap-1">
            <span className="text-[13px] font-semibold tracking-wide">Scroll Down</span>
            <ChevronDown className="h-6 w-6" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default MobileHero;
