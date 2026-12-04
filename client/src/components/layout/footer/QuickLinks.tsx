import { mainLinks } from "../../../config/navigation";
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
          </li>
        ))}
      </ul>
    </div>
);

export default QuickLinks;
