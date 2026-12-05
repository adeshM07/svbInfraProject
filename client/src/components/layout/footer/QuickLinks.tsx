import { mainLinks, serviceLinks } from "../../../config/navigation";
import { Link } from "react-router-dom";

const QuickLinks = () => (
    <div className="flex flex-col gap-5 lg:gap-11 w-fit lg:mx-0 place-items-start lg:place-items-start">
      <p className="md:text-[17px] lg:text-[20px] xl:text-[24px] text-[#ECECEC] font-semibold underline decoration-primary underline-offset-8 popins">
        Quick Links
      </p>
      <ul className="flex flex-col gap-3 text-[1rem] md:text-[1rem] lg:gap-4 lg:text-[1rem]">
        {mainLinks.map((item) => (
          <li key={item.to} className="flex flex-col">
          <Link
            to={item.to}
            className="text-white transition-all duration-300 cursor-pointer hover:text-primary hover:translate-x-2 inline-block"
          >
            {item.label}
          </Link>
          {item.to === "/services" && (
            <ul className="mt-2 flex flex-col gap-1.5 pl-4 text-[0.85rem]">
              {serviceLinks.map((service) => (
                <li key={service.to}>
                  <Link to={service.to} className="text-white/75 transition-colors duration-300 hover:text-primary">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          </li>
        ))}
      </ul>
    </div>
);

export default QuickLinks;
