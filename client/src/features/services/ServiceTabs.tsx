import { Link } from "react-router-dom";
import { services } from "../../content/services";
import useIsNarrowerThan from "../../hooks/useMediaQuery";

// Links between the service pages: a moving strip on phones, a row on larger screens.
const ServiceTabs = ({ activeId }: { activeId: string }) => {
  const isPhone = useIsNarrowerThan(740);
  const tabs = (copy: string, className: string) =>
    services.map((service) => (
      <Link
        key={`${copy}-${service.id}`}
        to={service.path}
        className={`${className} ${service.id === activeId ? "text-primary" : ""}`}
        aria-current={service.id === activeId ? "page" : undefined}
      >
        {service.name}
      </Link>
    ));

  if (isPhone) {
    return (
      <div className="relative w-full overflow-hidden">
        <div className="marquee flex items-center whitespace-nowrap">
          {tabs("first", "mx-8 md:text-[1.3rem] font-semibold")}
          {tabs("second", "mx-8 md:text-[1.3rem] font-semibold")}
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full md:text-[1.3rem] font-semibold justify-between mx-2 md:justify-evenly">
      {tabs("row", "hover:underline")}
    </div>
  );
};

export default ServiceTabs;
