import useIsNarrowerThan from "../../../hooks/useMediaQuery";
import { DownloadIcon, ExternalLinkIcon } from "../../ui/icons";
import { brochure, email, maps, phones } from "../../../config/site";
import { Phone, Mail, MapPin } from "lucide-react";

const FooterContact = () => {
  const isMobile = useIsNarrowerThan(1024);

  return (
    isMobile ? (
      <div className="flex flex-col gap-4">
        <p className="text-[#ECECEC] hidden md:block text-[17px] text-start popins font-semibold underline decoration-primary underline-offset-8">
          Get in Touch
        </p>
        <div className="flex flex-col gap-2">
          <div className="flex gap-1 place-items-center">
            <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
            <p className="text-white">Karnataka</p>
            <a href={maps.karnataka} aria-label="Karnataka office on Google Maps">
              <ExternalLinkIcon className="text-primary" />
            </a>
          </div>
          <div className="flex gap-1 place-items-center">
            <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
            <p className="text-white">Andhra Pradesh</p>
            <a href={maps.andhra} aria-label="Andhra Pradesh office on Google Maps">
              <ExternalLinkIcon className="text-primary" />
            </a>
          </div>
        </div>
        <div className="text-white [@media(min-width:650px)_and_(max-width:1200px)]:text-start md:text-center flex flex-col [@media(min-width:650px)_and_(max-width:1200px)]:flex-col md:flex-row gap-y-1">
          <a href={phones[0].tel}>+91 {phones[0].display}</a>{" "}
          <a href={phones[1].tel}>+91 {phones[1].display}</a>{" "}
        </div>
         <a
        href={brochure.href}
        download={brochure.fileName}
        className="contactUSBannerFormButton font-normal md:hidden text-ink flex justify-evenly place-items-center text-center bg-primary border-none md:bg-transparent w-[40vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[11vh] h-[5vh] md:w-[13vw] lg:h-[7vh] rounded-md md:border hover:border-none mx-auto lg:mx-0 transition duration-300 transform hover:bg-[#ffcf00] hover:scale-105 hover:shadow-lg cursor-pointer text-[1rem] md:text-[1.5rem]"
      >
        Brochure{" "}
        <DownloadIcon className="text-[1rem] md:text-[1.5rem]" />
      </a>
      </div>
    ) : (
      <div className="flex flex-col gap-11">
        <p className="text-[#ECECEC] text-[1rem] md:text-[17px] lg:text-[1.1rem] xl:text-[24px] text-start popins font-semibold underline decoration-primary underline-offset-8">
          Get in Touch
        </p>
        <div className="flex flex-col gap-6 md:gap-8 lg:gap-4 w-full">
          {/* 🏢 Bangalore Office */}
          <div className="flex items-start gap-3 md:gap-4">
            <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
            <div className="flex flex-col">
              <span className="popins text-[10px] md:text-[0.9rem] lg:text-[1rem] text-primary">
                Karnataka Office
              </span>
              <p className="text-[#ECECEC] popins text-[8px] md:text-[0.8rem] lg:text-[0.85rem] leading-relaxed">
                UB Tower, UB City, 24, Vittal Mallya Road,
                <br />
                Bengaluru, Karnataka - 560001
              </p>
            </div>
          </div>

          {/* 🏢 Andhra / Telangana Office */}
          <div className="flex items-start gap-3 md:gap-4">
            <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
            <div className="flex flex-col">
              <span className="popins text-[10px] md:text-[0.9rem] lg:text-[1rem] text-primary">
                Andhra / Telangana Office
              </span>
              <p className="text-[#ECECEC] popins text-[8px] md:text-[0.8rem] lg:text-[0.85rem] leading-relaxed">
                PCS Business Centre 40-6/3-3,
                <br />
                Co-operative, State Bank Colony, Labbipet,
                <br />
                Vijayawada, Andhra Pradesh - 520010
              </p>
            </div>
          </div>

          {/* 📞 Phone */}

          <div className="flex items-start gap-3 md:gap-4">
            <a
              href={phones[0].tel}
              className="flex gap-3 md:gap-4 place-items-center"
            >
              <Phone className="w-5 h-5 text-primary mt-1 shrink-0" />
              <p className="text-[#ECECEC] popins text-[8px] md:text-[0.8rem] lg:text-[0.85rem] leading-relaxed">
                +91 {phones[0].display} +91 {phones[1].display}
              </p>
            </a>
          </div>

          {/* ✉️ Email */}
          <div className="flex items-start gap-3 md:gap-4">
            <a
              href={email.mailto}
              className="flex gap-3 md:gap-4 place-items-center"
            >
              <Mail className="w-5 h-5 text-primary mt-1 shrink-0" />
              <p className="text-[#ECECEC] popins text-[8px] md:text-[0.8rem] lg:text-[0.85rem] leading-relaxed">
                {email.address}
              </p>
            </a>
          </div>
        </div>
      </div>
    )
  );
};

export default FooterContact;
