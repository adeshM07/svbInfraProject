import Marquee from "../../components/ui/Marquee";
import { defaultProjectVideo, projectCards } from "../../content/projects";
import useIsNarrowerThan from "../../hooks/useMediaQuery";
import VideoPlayer from "../../components/ui/VideoPlayer";
import { useState } from "react";

const ProjectShowcase = () => {
  const [projectVideo, setProjectVideo] = useState(defaultProjectVideo);
  const isMobile = useIsNarrowerThan(740);

  return (
    <div className="">
      <div className="custom-shape-container">
        <VideoPlayer
          src={projectVideo}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      <div className="flex w-full py-2 lg:py-6 relative">
        {isMobile ? (
          <p className="text-[#4D4D4D] w-[45vw] text-justify popins text-[8px] lg:text-[16px] lg:mt-5 font-semibold">
            We have successfully completed a wide range of earthwork and
            excavation projects for leading clients across Karnataka and
            Andhra Pradesh. Our portfolio includes residential,
            commercial, and infrastructure developments delivered with
            quality and precision.
          </p>
        ) : (
          <p className="text-[#4D4D4D] w-[48%] text-justify popins [@media(min-width:650px)_and_(max-width:1200px)]:text-[0.9rem] text-[0.6rem] lg:text-[1.5rem] xl:text-[1.2rem] lg:mt-3 font-semibold">
            We have successfully completed a wide range of earthwork and
            excavation projects for leading clients across Karnataka and
            Andhra Pradesh. Our portfolio includes residential,
            commercial, and infrastructure developments delivered with
            quality and precision.
          </p>
        )}
        <div
          className="absolute overflow-hidden -top-4 w-full left-[65%] md:left-[60%] md:-top-10 lg:left-[55%] lg:-top-24 xl:left-[55%] xl:-top-20"
        >
          <Marquee duration={30} groupClassName="gap-x-2 pr-2 lg:gap-x-6 lg:pr-6">
            {(isRepeat) =>
              projectCards.map((item, index) => (
                <button
                  type="button"
                  key={index} // the same picture appears more than once
                  onClick={() => setProjectVideo(item.video)}
                  tabIndex={isRepeat ? -1 : undefined}
                  aria-label={`Play the video for client project ${index + 1}`}
                  className="shrink-0 cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt=""
                    className="[@media(min-width:650px)_and_(max-width:1200px)]:w-[30vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[20vh] w-[17vw] h-[10vh] lg:w-[20vw] lg:h-[47vh] xl:w-67 xl:h-80 object-cover transition-transform duration-300 hover:scale-95"
                  />
                </button>
              ))
            }
          </Marquee>
        </div>
      </div>
    </div>
  );
};

export default ProjectShowcase;
