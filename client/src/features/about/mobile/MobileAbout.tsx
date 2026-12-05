import { Banner, Notch, Page, SectionTitle, YellowLink } from "../../../components/mobile/parts";
import banner from "../../../assets/about/aboutBannerIMG.webp";
import company from "../../../assets/about/aboutCompanyIMG.webp";
import middle from "../../../assets/about/aboutMidIMG.webp";

const stats = [
  { number: "100+", label: "Clients" },
  { number: "185+", label: "Successful projects" },
  { number: "45+", label: "Machines & Equipments" },
];

const reasons = [
  ["Upgraded Fleet", "Strong Machinery Fleet & Skilled Workforce"],
  ["Qualified Team", "Professional Reporting & Transparent Execution"],
  ["Reliable Results", "22+ Years of Execution Experience"],
  ["Safety Priority", "Strict Safety & Quality Compliance"],
  ["Clientele", "Capability to Handle Large-Scale Industrial Projects"],
];

const PAGE_BG = "#f8f8f8";

const MobileAbout = () => (
  <Page>
    <Banner image={banner} height={480} position="75% 50%">
      <h1 className="fontMon text-3xl font-extrabold leading-tight">
        <span className="text-primary">SVB Infra</span>
        <br />
        Building the Future with Experience and Excellence
      </h1>
      <p>Providing fast, flexible and professional earthmoving services statewide since 2003</p>
      <YellowLink to="/contact" className="self-start">Contact Us</YellowLink>
    </Banner>

    <section className="flex flex-col gap-[18px] px-5 py-10">
      <SectionTitle>About our company</SectionTitle>
      {/* "Proven," runs up the top left cut, the other two words sit in the bottom right cut */}
      <div className="relative -mx-2">
        <img src={company} alt="Excavator clearing a site, 22+ years of experience" loading="lazy" className="block aspect-square w-full rounded-2xl object-cover" />
        <h3 className="fontMon font-extrabold">
          <span className="absolute left-0 top-0 block rounded-br-2xl bg-background pb-4 pl-1.5 pr-3.5 pt-2">
            <Notch at="top-left" color={PAGE_BG} className="left-full top-0" />
            <Notch at="top-left" color={PAGE_BG} className="left-0 top-full" />
            <span className="block rotate-180 whitespace-nowrap text-[28px] leading-[1.1] [writing-mode:vertical-rl]">Proven,</span>
          </span>
          <span className="absolute bottom-0 right-0 block rounded-tl-2xl bg-background pl-[18px] pr-1.5 pt-3">
            <Notch at="bottom-right" color={PAGE_BG} className="bottom-full right-0" />
            <Notch at="bottom-right" color={PAGE_BG} className="bottom-0 right-full" />
            <span className="block whitespace-nowrap text-2xl leading-[1.35]">
              <span className="text-(--primary-hover)">Project,</span> Experience
            </span>
          </span>
        </h3>
      </div>
      <p className="text-[#4D4D4D]">
        <strong className="text-[#171717]">SVB Infra Projects</strong> is a professionally managed infrastructure and earthwork contracting company with over two decades of execution experience. We
        specialize in large-scale excavation, land development, rock excavation, soil retention and dewatering works for industrial, commercial and infrastructure projects.
      </p>
      <ul className="grid grid-cols-3 rounded-[10px] border border-[#E5E7EB] bg-white py-4 text-center">
        {stats.map((stat, index) => (
          <li key={stat.label} className={`px-1 ${index === 1 ? "border-x-2 border-ink" : ""}`}>
            <p className="fontMon text-[26px] font-extrabold">{stat.number}</p>
            <p className="text-xs leading-snug">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>

    <section className="flex flex-col gap-4 bg-white px-5 py-10">
      <SectionTitle>Why Choose Us</SectionTitle>
      <h3 className="fontMon text-[28px] font-extrabold leading-tight">
        Trusted <span className="text-(--primary-hover)">Infrastructure Execution</span> Partner
      </h3>
      <p>
        Backed by strong technical expertise and hands-on site knowledge, SVB Infra Projects delivers dependable excavation and site development solutions under complex ground conditions and tight
        timelines. Operating across Karnataka and Andhra Pradesh, we partner with developers, EPC contractors and industrial clients.
      </p>
      <img src={middle} alt="SVB Infra Projects" loading="lazy" className="h-auto w-[70%] self-center" />
      <ul className="flex flex-col gap-4">
        {reasons.map(([title, text]) => (
          <li key={title} className="flex items-center gap-3.5 rounded-xl border border-[#E5E7EB] p-4">
            <span aria-hidden="true" className="h-11 w-3 shrink-0 rounded-md bg-[#FFE26C]" />
            <div>
              <h4 className="fontMon text-[17px] font-bold">{title}</h4>
              <p className="text-sm text-[#4D4D4D]">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  </Page>
);

export default MobileAbout;
