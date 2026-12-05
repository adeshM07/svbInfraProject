import Responsive from "../components/mobile/Responsive";
import MobileContact from "../features/contact/mobile/MobileContact";
import ContactInfo from "../features/contact/ContactInfo";
import ContactForm from "../features/contact/ContactForm";
import Seo from "../components/layout/Seo";
import { DownloadIcon } from "../components/ui/icons";
import { brochure } from "../config/site";

const Contact = () => {
  return (
    <>
      <Seo
        title="Contact SVB Infra Projects | Bangalore & Vijayawada"
        description="Call, email or send an enquiry to SVB Infra Projects in Bengaluru and Vijayawada for excavation and infrastructure work."
        path="/contact"
      />
      <Responsive
        mobile={<MobileContact />}
        desktop={
          <>
      <div className="w-screen">
        <div
          id="contactUSBanner"
          className="flex flex-col gap-[51px] w-full [@media(min-width:650px)_and_(max-width:1200px)]:min-h-fit min-h-[45vh] md:min-h-[45vh] lg:min-h-[95vh] mb-[5rem]"
        >
          <h1 className="contactUSbannertitle text-white text-[1.2rem] md:text-[2.5rem] md:leading-12 lg:text-[4rem] leading-7 lg:leading-19 mx-6 md:ml-12 md:mr-0 lg:ml-48 pt-[40px] lg:pt-[90px]">
            Contact SVB Infra Projects — Your
            <br className="[@media(min-width:300px)_and_(max-width:410px)]:hidden md:block xl:hidden 2xl:block" />{" "}
            Partner for Reliable{" "}
            <span className="text-primary">
              Construction <br className="xl:hidden 2xl:block" /> Solutions
            </span>{" "}
          </h1>
          <div className="w-[88vw] lg:w-[69vw] min-h-fit lg:pl-[5rem] bg-white rounded-lg lg:py-[60px] lg:gap-[80px] lg:pr-[48px] mx-auto">
            <p className="contactUSBannerInfoTitle flex flex-col gap-y-2 md:flex-row justify-between font-semibold text-[1.2rem] text-center lg:text-[2rem] text-ink my-10 lg:my-0 lg:text-start lg:mb-14">
              Get in touch
              <a
                href={brochure.href}
                download={brochure.fileName}
                className="contactUSBannerFormButton font-normal text-ink flex justify-evenly place-items-center text-center bg-primary border-none md:bg-transparent w-[40vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[11vh] h-[5vh] md:w-[13vw] lg:h-[7vh] rounded-md md:border hover:border-none mx-auto lg:mx-0 transition duration-300 transform hover:bg-[#ffcf00] hover:scale-105 hover:shadow-lg cursor-pointer text-[1rem] md:text-[1.5rem]"
              >
                Brochure{" "}
                <DownloadIcon className="text-[1rem] md:text-[1.5rem]" />
              </a>
            </p>
            <div className="flex flex-col-reverse lg:flex-row gap-[4rem]">
              <ContactInfo />
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
          </>
        }
      />
    </>
  );
};

export default Contact;
