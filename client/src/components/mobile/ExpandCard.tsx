import { useEffect, useId, useRef, useState } from "react";
import type { ContentBlock } from "../../types";

// A card that opens by itself when it scrolls into the upper part of the screen.
const ExpandCard = ({ title, image, points, heading: Heading = "h3" }: ContentBlock & { heading?: "h2" | "h3" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const panelId = useId();

  useEffect(() => {
    const card = ref.current;
    if (!card) return undefined;
    if (!("IntersectionObserver" in window)) {
      setOpen(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOpen(true);
        observer.disconnect(); // once opened, the visitor is in control
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(card);
    return () => observer.disconnect();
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
