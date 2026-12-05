import { useState } from "react";
import VideoPlayer from "../../../components/ui/VideoPlayer";
import { Rail } from "../../../components/mobile/parts";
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
      <Rail>
        {cards.map((card, index) => (
          <button
            key={card.name}
            type="button"
            onClick={() => setSelected(index)}
            aria-pressed={index === selected}
            className={`w-[150px] overflow-hidden rounded-xl border-2 text-left ${index === selected ? "border-primary bg-[#FFF3CC]" : "border-[#E5E7EB] bg-white"}`}
          >
            {/* the top part of the card picture is the client's logo */}
            <span className="block aspect-[1232/760] overflow-hidden">
              <img src={card.src} alt="" loading="lazy" className="block w-full" />
            </span>
            <span className="block px-2.5 pb-2.5 pt-2">
              <span className="block text-[13px] font-semibold leading-snug">{card.name}</span>
              <span className="block text-xs text-[#4D4D4D]">{card.year}</span>
            </span>
          </button>
        ))}
      </Rail>
    </>
  );
};

export default ProjectSelector;
