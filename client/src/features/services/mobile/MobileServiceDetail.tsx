import { Link } from "react-router-dom";
import ExpandCard from "../../../components/mobile/ExpandCard";
import { Page } from "../../../components/mobile/parts";
import { services, type Service, type ServiceId } from "../../../content/services";

const tabNames: Record<ServiceId, string> = {
  "earth-excavation": "Excavation",
  "rock-excavation": "Rock",
  "soil-retention": "Retention",
  dewatering: "Dewatering",
};

// tab order as approved in the design
const tabOrder: ServiceId[] = ["earth-excavation", "rock-excavation", "soil-retention", "dewatering"];

const MobileServiceDetail = ({ service }: { service: Service }) => (
  <Page>
    <nav aria-label="Services" className="px-2.5 pt-2.5">
      <ul className="grid grid-cols-4 rounded-full bg-ink p-1 text-xs font-semibold">
        {tabOrder.map((id) => {
          const item = services.find((entry) => entry.id === id)!;
          const active = item.id === service.id;
          return (
            <li key={item.id}>
              <Link to={item.path} aria-current={active ? "page" : undefined} className={`flex h-[38px] items-center justify-center rounded-full ${active ? "bg-primary text-primary-foreground" : "text-white"}`}>
                {tabNames[item.id]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>

    <section className="flex flex-col gap-3 px-5 pb-2 pt-7">
      <p className="fontMon self-start border-b-2 border-primary text-lg font-semibold">{service.name}</p>
      <h1 className="fontMon text-[32px] font-extrabold leading-tight [&_br]:hidden [&_span]:text-(--primary-hover)">{service.headline}</h1>
      <p className="[&_br]:hidden">{service.intro}</p>
    </section>

    <section className="flex flex-col gap-3.5 px-4 pb-10 pt-5">
      {/* each card opens by itself as it scrolls into view, as on the HSE page */}
      {service.blocks.map((block) => (
        // the key includes the service, so changing tabs starts with fresh closed cards
        <ExpandCard key={`${service.id}-${block.title}`} heading="h2" title={block.title} image={block.image} points={block.points} />
      ))}
    </section>
  </Page>
);

export default MobileServiceDetail;
