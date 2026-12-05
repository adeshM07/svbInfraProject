import { Banner, Page } from "../../../components/mobile/parts";
import Marquee from "../../../components/ui/Marquee";
import { hseBlocks } from "../../../content/hse";
import banner from "../../../assets/hse/HSEBannerBG.webp";
import signage from "../../../assets/hse/hseCard1.webp";
import gear from "../../../assets/hse/hseCard2.webp";
import supervision from "../../../assets/hse/hseCard3.webp";
import team from "../../../assets/hse/hseCard4.webp";
import photo1 from "../../../assets/hse/infoCardIMG1.webp";
import photo2 from "../../../assets/hse/infoCardIMG2.webp";
import photo3 from "../../../assets/hse/infoCardIMG3.webp";
import photo4 from "../../../assets/hse/infoCardIMG4.webp";
import ExpandCard from "../../../components/mobile/ExpandCard";

const highlights = [
  [signage, "Safety signage: visual reminders for site safety compliance"],
  [gear, "Protective gear: mandatory PPE for every employee"],
  [supervision, "Site supervision: on-site monitoring and guidance"],
  [team, "Team safety: encouraging proactive safety actions"],
];

// each card has its own photo on phones
const photos = [photo1, photo2, photo3, photo4];

const MobileHse = () => (
  <Page>
    <Banner image={banner} height={360}>
      <h1 className="fontMon text-3xl font-extrabold leading-tight">
        <span className="text-primary">Health, Safety &amp; Environmental</span> Practices
      </h1>
      <p>Delivering infrastructure that’s safe, responsible and built for the future.</p>
    </Banner>

    {/* moves by itself */}
    <div className="no-scrollbar keep-moving w-full overflow-hidden pt-6">
      <Marquee duration={20} groupClassName="gap-3 pr-3">
        {highlights.map(([image, text]) => (
          <img key={image} src={image} alt={text} className="h-auto w-[230px] shrink-0" />
        ))}
      </Marquee>
    </div>

    <section className="flex flex-col gap-3 px-5 pb-4 pt-8">
      <p className="fontMon self-start border-b-2 border-primary text-lg font-semibold">Our Commitment to HSE</p>
      <h2 className="fontMon text-3xl font-extrabold leading-tight">
        Your Safety, <span className="text-(--primary-hover)">Our</span> Priority.
      </h2>
      <p>At SVB Infra Projects, health, safety and environmental protection are at the core of everything we do.</p>
    </section>

    <section className="flex flex-col gap-3.5 px-4 pb-10">
      {hseBlocks.map((block, index) => (
        <ExpandCard key={block.title} title={block.title} points={block.points} image={{ src: photos[index] }} />
      ))}
    </section>
  </Page>
);

export default MobileHse;
