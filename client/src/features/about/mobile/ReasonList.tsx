import { useEffect, useRef, useState } from "react";

// The reason passing the middle of the screen gets its yellow capsule lit.
const ReasonList = ({ reasons }: { reasons: string[][] }) => {
  const [active, setActive] = useState(-1);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const update = () => {
      const middle = window.innerHeight / 2;
      let found = -1;
      let nearest = Infinity;
      Array.from(list.current?.children ?? []).forEach((item, index) => {
        const box = item.getBoundingClientRect();
        const distance = Math.abs(box.top + box.height / 2 - middle);
        if (distance < nearest && distance <= box.height) {
          nearest = distance;
          found = index;
        }
      });
      setActive(found);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <ul ref={list} className="flex flex-col gap-4">
      {reasons.map(([title, text], index) => (
        <li key={title} className="flex items-center gap-3.5 rounded-xl border border-[#E5E7EB] p-4">
          <span
            aria-hidden="true"
            data-active={index === active}
            className={`h-11 w-3 shrink-0 rounded-md transition duration-300 ${index === active ? "scale-y-125 bg-primary shadow-[0_0_6px_rgb(253_192_0/0.35)]" : "bg-[#FFF0B8]"}`}
          />
          <div>
            <h4 className="fontMon text-[17px] font-bold">{title}</h4>
            <p className="text-sm text-[#4D4D4D]">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ReasonList;
