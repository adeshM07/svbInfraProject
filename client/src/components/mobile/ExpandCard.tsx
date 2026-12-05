import { useEffect, useId, useRef, useState } from "react";
import type { ContentBlock } from "../../types";

// A card that opens by itself once it has travelled 70% of the way up the screen.
const ExpandCard = ({ title, image, points, heading: Heading = "h3" }: ContentBlock & { heading?: "h2" | "h3" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const panelId = useId();

  useEffect(() => {
    // a scroll listener, not an observer: a fast flick can carry a card past a narrow band unnoticed
    const check = () => {
      const box = ref.current?.getBoundingClientRect();
      if (!box || box.bottom <= 0 || box.top > window.innerHeight * 0.3) return;
      setOpen(true);
      window.removeEventListener("scroll", check); // once opened, the visitor is in control
    };

    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <article ref={ref} className="overflow-hidden rounded-[14px] bg-white shadow-md">
      <Heading>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={panelId} className="fontMon flex w-full items-center justify-between gap-3 p-[18px] text-left text-[17px] font-bold">
          <span>{title}</span>
          <span aria-hidden="true" className="text-2xl leading-none text-(--primary-hover)">{open ? "−" : "+"}</span>
        </button>
      </Heading>
      <div id={panelId} inert={!open} className={`grid transition-[grid-template-rows] duration-500 motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0 overflow-hidden">
          <img src={image.src} alt={title} loading="lazy" className="block h-[200px] w-full object-cover" />
          <ul className="list-disc py-3.5 pl-[38px] pr-[18px] marker:text-(--primary-hover)">
            {points.map((point) => (
              <li key={point} className="py-[3px]">{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
};

export default ExpandCard;
