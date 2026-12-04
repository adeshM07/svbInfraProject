import { ChevronDown } from "lucide-react";
import VideoPlayer from "../../components/ui/VideoPlayer";
import useScrollProgress from "../../hooks/useScrollProgress";

// Fixed video behind the first screen of the home page.
// The scroll state lives here so that scrolling does not re-render the whole site.
const Hero = () => {
  const progress = useScrollProgress();
  const showTitle = progress <= 0.05;
  const showArrow = progress < 0.2;

  return (
    <div className="hero-video-container w-full">
      <VideoPlayer src="https://res.cloudinary.com/dkuwwakct/video/upload/v1768290494/LandingVideoTrimmed_ovxi4q.mp4" />
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{ backgroundColor: `rgba(0,0,0,${progress})` }}
      />
      <h1
        className={`popins-bold absolute text-white
          2xl:text-[100px] xl:text-[65px] lg:text-[56px] md:text-5xl
          sm:text-4xl text-4xl leading-tight font-bold
          bottom-50 xl:bottom-30 px-3 sm:px-5 xl:px-30
          flex flex-col transition-all duration-300 ease-out
          ${showTitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"}`}
      >
        Total <br />
        <span className="text-primary">Excavation Solutions</span>
      </h1>

      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2
          flex flex-col items-center gap-2 text-background transition-all duration-300
          ${showArrow ? "opacity-80 translate-y-0 animate-bounce" : "opacity-0 translate-y-4 pointer-events-none"}`}
      >
        <span className="text-sm tracking-wide font-semibold">Scroll Down</span>
        <ChevronDown className="w-6 h-6" />
      </div>
    </div>
  );
};

export default Hero;
