import FooterBrand from "./footer/FooterBrand";
import QuickLinks from "./footer/QuickLinks";
import FooterContact from "./footer/FooterContact";
import FooterBottom from "./footer/FooterBottom";

const Footer = () => {
  return (
    <>
      <div className="bg-[#F8F8F8] w-full">
        <div
          id="footer"
          className="py-5 h-fit lg:max-h-fit w-full flex flex-col gap-5 md:gap-8 z-300 px-3 sm:px-5 xl:px-30 md:py-10"
        >
          <div className="lg:h-fit flex flex-col gap-y-4 md:flex-row justify-between">
            <FooterBrand />
            <QuickLinks />
            <FooterContact />
          </div>
          <hr className="border-none h-[2px] bg-white opacity-50 mx-2 lg:mx-20" />
          <FooterBottom />
        </div>
      </div>
    </>
  );
};

export default Footer;
