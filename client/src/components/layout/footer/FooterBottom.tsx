import { socials } from "../../../config/site";
import { Youtube, Facebook, Copyright } from "lucide-react";

const FooterBottom = () => (
    <div className="lg:h-fit flex flex-col gap-1 md:gap-4 place-items-center justify-center">
      <div className="flex gap-2 lg:mt-0">
        <a
          href={socials.facebook}
          aria-label="Facebook"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Facebook className="w-5 h-5 text-white" />
        </a>

        <a
          href={socials.youtube}
          aria-label="YouTube"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Youtube className="w-5 h-5 text-white" />
        </a>
      </div>
      <div className="flex gap-2 mt-1 place-items-center">
        <Copyright className="w-3 h-3 text-white" />
        <p className="text-white popins [@media(min-width:650px)_and_(max-width:1200px)]:text-[1rem] text-[0.5rem] md:text-[0.9rem] lg:text-[0.8rem]">
          Copyright {new Date().getFullYear()} SVB Infra Projects. All rights reserved.
        </p>
      </div>
    </div>
);

export default FooterBottom;
