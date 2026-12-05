import { useState } from "react";
import Marquee from "../../../components/ui/Marquee";
import VideoPlayer from "../../../components/ui/VideoPlayer";
import { clientProjects, projectCards } from "../../../content/projects";

// Tapping a client changes the video in the box above.
const ProjectSelector = () => {
  const [selected, setSelected] = useState(0);
  const cards = clientProjects.map((client) => ({ ...client, ...projectCards[client.card] }));
  const now = cards[selected];

  return (
    <>
      <div className="mx-3 overflow-hidden rounded-2xl bg-primary-foreground shadow-lg">
        <VideoPlayer key={now.video} src={now.video} aria-label={`Video for ${now.name}`} className="block h-[230px] w-full object-cover" />
        <div aria-live="polite" className="flex items-center gap-3 px-4 py-3.5 text-white">
          <div className="min-w-0 flex-1">
            <p className="fontMon text-[17px] font-bold leading-snug">{now.name}</p>
            <p className="text-[13px] text-[#ECECEC]">{now.place}</p>
          </div>
          <span className="rounded-full bg-primary px-3 py-1 text-[13px] font-semibold text-primary-foreground">{now.year}</span>
        </div>
      </div>
      <p className="mx-5 text-[13px] font-semibold text-[#4D4D4D]">Tap a client to watch their project</p>
      {/* the cards keep moving; the chosen one is lifted above the others */}
      <div className="no-scrollbar keep-moving w-full overflow-hidden">
        <Marquee duration={20} groupClassName="gap-3 pr-3 pb-6 pt-3">
          {(isRepeat) =>
            cards.map((card, index) => (
              <button
                key={card.name}
                type="button"
                onClick={() => setSelected(index)}
                aria-pressed={index === selected}
                aria-label={`${card.name}, ${card.year}`}
                tabIndex={isRepeat ? -1 : undefined}
                className={`w-[190px] shrink-0 self-start transition duration-300 ${
                  index === selected ? "-translate-y-2 scale-[1.03] [filter:drop-shadow(0_14px_12px_rgb(0_0_0/0.22))_drop-shadow(0_4px_4px_rgb(0_0_0/0.16))]" : ""
                }`}
              >
                <img src={card.src} alt="" className="block h-auto w-full" />
              </button>
            ))
          }
        </Marquee>
      </div>
    </>
  );
};

export default ProjectSelector;
