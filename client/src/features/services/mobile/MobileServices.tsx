import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Banner, Page, SectionTitle } from "../../../components/mobile/parts";
import { serviceCards, type ServiceId } from "../../../content/services";
import banner from "../../../assets/services/serviceBannerIMG.webp";

const cardText: Record<ServiceId, [string, string]> = {
  "earth-excavation": ["Excavation Soil / Earth", "Digging foundations and preparing the site for construction."],
  "rock-excavation": ["Rock Excavation", "Efficient removal of large rock volumes for smooth project."],
  "soil-retention": ["Soil Retention Systems", "Slope stability and structural support by strengthening soil."],
  dewatering: ["Dewatering Systems", "Removing excess water to ensure safe and efficient construction."],
};

// the cards follow the order of the pictures on the desktop page
const order: ServiceId[] = ["earth-excavation", "rock-excavation", "soil-retention", "dewatering"];

const MobileServices = () => (
  <Page>
    <Banner image={banner} height={400}>
      <h1 className="fontMon text-3xl font-extrabold leading-tight">
        Your Trusted Partner for Excavation &amp; <span className="text-primary">Infrastructure Execution</span>
      </h1>
      <p>Delivering top-quality machinery and equipment to ensure every project runs smoothly, safely, and efficiently.</p>
    </Banner>

    <section className="flex flex-col gap-4 px-4 py-8">
      <SectionTitle className="mx-1">Our Services</SectionTitle>
      {order.map((id) => {
        const service = serviceCards.find((item) => item.id === id)!;
        const [title, text] = cardText[id];
        return (
          <Link key={id} to={service.path} className="block overflow-hidden rounded-[14px] bg-white shadow-md">
            <img src={service.blocks[0].image.src} alt="" loading="lazy" className="block h-[190px] w-full object-cover" />
            <span className="flex items-center gap-3 p-4">
              <span className="flex-1">
                <span className="fontMon block text-[19px] font-bold">{title}</span>
                <span className="block text-sm text-[#4D4D4D]">{text}</span>
              </span>
              <span aria-hidden="true" className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <ArrowUpRight size={22} strokeWidth={1.75} />
              </span>
            </span>
          </Link>
        );
      })}
    </section>
  </Page>
);

export default MobileServices;
