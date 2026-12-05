import Responsive from "../components/mobile/Responsive";
import MobileServiceDetail from "../features/services/mobile/MobileServiceDetail";
import MediaBlock from "../components/ui/MediaBlock";
import Seo from "../components/layout/Seo";
import ServiceTabs from "../features/services/ServiceTabs";
import { getService, type ServiceId } from "../content/services";

const ServiceDetail = ({ id }: { id: ServiceId }) => {
  const service = getService(id);

  return (
    <>
      <Seo {...service.seo} path={service.path} />
      <Responsive
        mobile={<MobileServiceDetail service={service} />}
        desktop={
          <>
      <div className="px-2.5 md:px-8 lg:px-15 xl:px-30 my-15 md:my-20 flex flex-col gap-10">
        <div className="flex flex-col gap-7 lg:gap-10">
          <div className="flex place-items-center gap-3">
            <p className="text-[20px] inline lg:text-[32px] md:text-[30px] sm:text-[24px] border-b-2 border-b-primary font-semibold">
              {service.name}
            </p>
          </div>
          <div className="flex flex-col gap-2 lg:gap-4">
            <h1 className="text-ink xl:text-6xl lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold leading-tight">
              {service.headline}
            </h1>
            <p className="xl:text-xl lg:text-xl md:text-lg text-sm lg:max-w-[700px] md:max-w-[500px] leading-relaxed text-ink">
              {service.intro}
            </p>
          </div>
        </div>

        <div
          className={`w-full flex flex-col place-items-center gap-[27px] md:gap-[150px] lg:gap-[150px] ${
            service.spacedBlocks ? "lg:my-[81px]" : ""
          }`}
        >
          {service.blocks.map((block, index) => (
            // the first photo is visible on arrival, so it is not lazy-loaded
            <MediaBlock key={block.title} {...block} reverse={index % 2 === 1} lazy={index > 0} />
          ))}
        </div>

        <ServiceTabs activeId={service.id} />
      </div>
          </>
        }
      />
    </>
  );
};

export default ServiceDetail;
