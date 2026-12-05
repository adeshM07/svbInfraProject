import VideoPlayer from "../../../components/ui/VideoPlayer";
import { Page, SectionTitle } from "../../../components/mobile/parts";
import { cardDetails } from "../../../content/fleet";

const fleetVideo = "https://res.cloudinary.com/dkuwwakct/video/upload/v1768292134/ourFleetVideo_xhvgtx.mp4";

const stats = [
  ["Total Machines", "45+ Machines"],
  ["Availability", "Immediate"],
  ["Fleet Diversity", "Heavy Machinery"],
  ["Successful Projects", "185+ Projects"],
];

const MobileFleet = () => (
  <Page>
    <section className="relative h-[340px] bg-ink">
      <VideoPlayer src={fleetVideo} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-x-5 inset-y-0 flex flex-col justify-center gap-2.5 text-white">
        <h1 className="fontMon text-3xl font-extrabold leading-tight">
          Powering <span className="text-primary">Progress</span> with Modern Machinery
        </h1>
        <p className="text-sm">Equipped with advanced machinery, we deliver efficient, precise and dependable results across all project scales.</p>
      </div>
    </section>

    <ul className="grid grid-cols-2 gap-px bg-[#E5E7EB] text-center">
      {stats.map(([title, value]) => (
        <li key={title} className="bg-white p-3.5">
          <p className="fontMon font-bold">{title}</p>
          <p className="text-sm text-[#4D4D4D]">{value}</p>
        </li>
      ))}
    </ul>

    <section className="flex flex-col gap-2.5 px-5 pb-3 pt-8">
      <SectionTitle>Our Powerful Machines</SectionTitle>
      <h3 className="fontMon text-[26px] font-extrabold leading-tight">
        Power, Precision and Performance, <span className="text-(--primary-hover)">All in One Fleet.</span>
      </h3>
      <p>A fleet engineered for strength, accuracy, and unmatched efficiency. Fleet deployed as per project scale and execution requirement.</p>
    </section>

    <ul className="grid grid-cols-2 gap-3 px-4 pb-10 pt-3">
      {cardDetails.map((machine) => (
        // soft round corners, and a slanted yellow edge under the photo
        <li key={machine.title} className="overflow-hidden rounded-[22px] bg-white shadow-[0_3px_12px_rgb(0_0_0/0.14)]">
          <div className="bg-linear-to-t from-primary from-50% to-white to-50% [clip-path:polygon(0_0,100%_0,100%_100%,0_calc(100%-20px))]">
            <img src={machine.img} alt={machine.title} loading="lazy" className="block h-[140px] w-full object-cover [clip-path:polygon(0_0,100%_0,100%_calc(100%-6px),0_calc(100%-26px))]" />
          </div>
          <div className="px-3 pb-5 pt-1.5">
            <h4 className="fontMon text-[15px] font-bold leading-snug">{machine.title}</h4>
            <p className="mt-1 text-[13px] leading-snug text-[#4D4D4D]">{machine.desc}</p>
          </div>
        </li>
      ))}
    </ul>
  </Page>
);

export default MobileFleet;
