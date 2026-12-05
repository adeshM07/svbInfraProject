import { ChevronDown } from "lucide-react";
import VideoPlayer from "../../../components/ui/VideoPlayer";
import useScrollProgress from "../../../hooks/useScrollProgress";

// Full-screen video fixed behind the first screen of the phone home page.
const MobileHero = () => {
  const progress = useScrollProgress();
  // 1 at the top, 0 after a short scroll. It follows the finger directly, so even a fast scroll
  // cannot leave the title behind for the next text to run into.
  const fade = Math.max(0, 1 - progress / 0.08);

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
        <div className="absolute inset-x-5 inset-y-0 flex flex-col justify-center">
          <h1 className="fontMon text-[44px] font-extrabold leading-[1.08] text-white" style={{ opacity: fade, transform: `translateY(${(fade - 1) * 64}px)` }}>
            Total
            <br />
            <span className="text-primary">Excavation Solutions</span>
          </h1>
        </div>

        <div
          aria-hidden="true"
          className="popins absolute inset-x-0 bottom-5 flex flex-col items-center text-white"
          style={{ opacity: fade * 0.9 }}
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
