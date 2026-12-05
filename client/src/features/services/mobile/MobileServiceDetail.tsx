import { Link } from "react-router-dom";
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

    <section className="flex flex-col gap-[18px] px-4 pb-10 pt-5">
      {service.blocks.map((block) => (
        <article key={block.title} className="overflow-hidden rounded-[14px] bg-white shadow-md">
          <img src={block.image.src} alt={block.title} loading="lazy" className="block h-[210px] w-full object-cover" />
          <div className="p-[18px]">
            <h2 className="fontMon mb-2 text-[19px] font-bold text-(--primary-hover)">{block.title}</h2>
            <ul className="list-disc pl-5 marker:text-(--primary-hover)">
              {block.points.map((point) => (
                <li key={point} className="py-[3px]">{point}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  </Page>
);

export default MobileServiceDetail;
