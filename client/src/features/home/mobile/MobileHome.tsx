import { Link } from "react-router-dom";
import Marquee from "../../../components/ui/Marquee";
import VideoPlayer from "../../../components/ui/VideoPlayer";
import { Notch, Page, SectionTitle, YellowLink } from "../../../components/mobile/parts";
import { fleetData } from "../../../content/fleetStrip";
import { cardData } from "../../../content/stats";
import pillars from "../../../assets/home/pillarsOfTrustIMG.webp";
import contactBg from "../../../assets/home/landingContactUSBG.webp";
import ProjectSelector from "./ProjectSelector";

const siteVideo = "https://res.cloudinary.com/dkuwwakct/video/upload/v1768290441/boxVideoTrimmed_nlhwd1.mov";

const MobileHome = () => (
  <>
    {/* no background: the hero video stays visible behind this part. The bottom space holds the
        next section back until this text has passed the middle of the screen. */}
    <section className="popins flex flex-col gap-5 px-5 pb-[50svh] pt-20 text-lg leading-[1.6] text-white max-[380px]:text-base">
      <h2 className="fontMon text-[38px] font-bold leading-[1.15] max-[380px]:text-[32px]">
        Building with <span className="text-primary">Precision and Reliability</span>
      </h2>
      <p>Delivering reliable infrastructure solutions with modern machinery and expert execution.</p>
      <YellowLink to="/our-fleet-2" className="self-start px-7 py-4">See Our Fleet</YellowLink>
    </section>

    <Page>

    <section className="flex flex-col gap-[18px] bg-white px-5 py-10">
      {/* video with the title cut into its lower left corner */}
      <div className="relative -mx-2">
        <VideoPlayer src={siteVideo} className="block h-[400px] w-full rounded-[14px] object-cover" />
        <div className="absolute bottom-0 left-0 rounded-tr-2xl bg-white pl-2 pr-[18px] pt-3.5">
          <Notch at="bottom-left" color="#FFFFFF" className="bottom-full left-0" />
          <Notch at="bottom-left" color="#FFFFFF" className="bottom-0 left-full" />
          <h2 className="fontMon whitespace-nowrap text-[22px] font-bold leading-[1.3]">
            Great Relationships,
            <br />
            Greater <span className="text-(--primary-hover)">Infrastructure</span>
          </h2>
        </div>
      </div>
      <p>
        SVB Infra Projects is a professionally managed infrastructure and earthwork contracting company with over two decades of execution experience. We specialize in large-scale soil and rock excavation,
        land development, soil retention, and dewatering works, delivering reliable, safe, and efficient solutions for industrial, commercial, and infrastructure projects across Bengaluru and Andhra Pradesh.
      </p>
      <ul className="-mx-2.5 grid grid-cols-[1fr_1fr_1.12fr] gap-1.5">
        {cardData.map((card) => (
          <li key={card.label} className="flex min-h-14 items-center justify-center gap-[5px] rounded-lg border-2 border-primary px-[3px] py-1.5">
            <span className="fontMon text-xl font-semibold leading-none max-[380px]:text-[17px]">{card.number}</span>
            <span className="w-min text-[11px] font-semibold leading-[1.3] max-[380px]:text-[10px]">{card.label}</span>
          </li>
        ))}
      </ul>
      <YellowLink to="/about-us">Know More</YellowLink>
    </section>

    <section className="flex flex-col gap-[18px] px-5 py-10">
      <SectionTitle>Pillars of Trust</SectionTitle>
      <img src={pillars} alt="Pillars of trust: quality, safety, commitment, skilled team, innovation" loading="lazy" className="h-auto w-full" />
    </section>

    <section className="flex flex-col gap-[18px] bg-white py-10">
      <div className="flex flex-col gap-3.5 px-5">
        <SectionTitle>Our Fleet</SectionTitle>
        <h3 className="fontMon text-[28px] font-bold leading-tight">
          Force Behind Every <span className="text-(--primary-hover)">Foundation</span>
        </h3>
        <p>
          At SVB Infra Projects, our modern fleet includes robust earth-moving and material-handling machines such as JCB (3DX), Tata Hitachi EX-70, L &amp; T Komatsu, Volvo EX-210, JCB 380 Xtra, along with 16
          cum Bharat Benz &amp; MAN dumpers, 18 cum AMW dumpers &amp; 23 CUM TATA Prima Dumpers ensuring powerful performance and reliable support for every excavation and infrastructure task.
        </p>
      </div>
      {/* moves by itself; for people who ask for less motion it stays still and can be swiped */}
      <div className="no-scrollbar keep-moving w-full overflow-hidden">
        <Marquee duration={18} groupClassName="gap-3 pr-3">
          {fleetData.map((image, index) => (
            <img key={image} src={image} alt={`Fleet ${index + 1}`} className="h-[300px] w-[260px] shrink-0 rounded-[10px] object-cover" />
          ))}
        </Marquee>
      </div>
      <YellowLink to="/our-fleet-2" className="mx-5">Explore All</YellowLink>
    </section>

    <section className="flex flex-col gap-[18px] py-10">
      <SectionTitle className="mx-5">Our Projects</SectionTitle>
      <ProjectSelector />
      <p className="mx-5 text-[#4D4D4D]">
        We have successfully completed a wide range of earthwork and excavation projects for leading clients across Karnataka and Andhra Pradesh. Our portfolio includes residential, commercial and
        infrastructure developments delivered with quality and precision.
      </p>
    </section>

    <section className="relative mx-3 mb-6 overflow-hidden rounded-xl bg-primary-foreground text-white">
      <img src={contactBg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative flex flex-col gap-3.5 bg-black/35 px-5 py-8">
        <p className="font-semibold">Let's Build Your Next Project Together</p>
        <h2 className="fontMon text-4xl font-extrabold leading-tight">Contact Us!</h2>
        <Link to="/contact" className="rounded-lg bg-primary py-3.5 text-center font-semibold text-primary-foreground">
          Contact Now
        </Link>
      </div>
    </section>
    </Page>
  </>
);

export default MobileHome;
