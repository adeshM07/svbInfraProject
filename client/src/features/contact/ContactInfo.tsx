import mail from "../../assets/contact/mail_marker_black.png";
import phone from "../../assets/contact/phone_marker_black.png";
import address from "../../assets/contact/address_marker_black.png";
import fb from "../../assets/contact/facebook-black-marker.png";
import yt from "../../assets/contact/contact-yt-icon.png";
import { email, phones, socials } from "../../config/site";

const ContactInfo = () => (
    <div className="lg:w-[30vw] h-fit">
      <div className="flex flex-col gap-10 lg:gap-10">
        <div className="flex flex-col gap-[20px] lg:gap-[26px]">
          <div className="flex gap-6 mx-auto lg:mx-0 lg:gap-7 w-[80vw] lg:w-[26vw] h-fit">
            <img
              src={address}
              alt=""
              className="w-[3vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[5vh] [@media(min-width:650px)_and_(max-width:1200px)]:w-[2vw] h-[2.3vh] lg:w-[1vw] lg:h-[3vh] mt-3"
            />
            <div className="flex flex-col">
              <span className="popins text-[10px] md:text-[0.9rem] lg:text-[1rem] text-primary">
                Karnataka Office
              </span>
              <p className="text-black popins text-[8px] md:text-[0.8rem] lg:text-[0.85rem] leading-relaxed">
                UB Tower, UB City, 24, Vittal Mallya Road,
                <br />
                Bengaluru, Karnataka - 560001
              </p>
            </div>
          </div>
          <div className="flex gap-6 mx-auto lg:mx-0 lg:gap-7 w-[80vw] lg:w-[26vw] h-fit">
            <img
              src={address}
              alt=""
              className="w-[3vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[5vh] [@media(min-width:650px)_and_(max-width:1200px)]:w-[2vw] h-[2.3vh] lg:w-[1vw] lg:h-[3vh] mt-3"
            />
            <div className="flex flex-col">
              <span className="popins text-[10px] md:text-[0.9rem] lg:text-[1rem] text-primary">
                Andhra & Telangana Office
              </span>
              <p className="text-black popins text-[8px] md:text-[0.8rem] lg:text-[0.85rem] leading-relaxed">
                PCS Business Centre 40-6/3-3,
                <br />
                Co-operative, State Bank Colony, Labbipet,
                <br />
                Vijayawada, Andhra Pradesh - 520010
              </p>
            </div>
          </div>
          <div className="flex gap-6 mx-auto lg:mx-0 lg:gap-7 place-items-center w-[80vw] lg:w-[26vw] h-fit">
            <a href={phones[0].tel} className="flex gap-6">
              <img
                src={phone}
                alt=""
                className="[@media(min-width:650px)_and_(max-width:1200px)]:h-[5vh] [@media(min-width:650px)_and_(max-width:1200px)]:w-[2vw] w-[3vw] h-[2.3vh] lg:w-[1vw] lg:h-[3vh]"
              />
              <p className="text-ink popins-contact text-[0.9rem] lg:text-[1rem]">
                +91 {phones[0].display} , +91 {phones[1].display}
              </p>
            </a>
          </div>
          <div className="flex gap-6 mx-auto lg:mx-0 lg:gap-7 w-[80vw] lg:w-[26vw] h-fit">
            <a
              href={email.mailto}
              className="flex gap-6 place-items-center"
            >
              <img
                src={mail}
                alt=""
                className="[@media(min-width:650px)_and_(max-width:1200px)]:h-[5vh] [@media(min-width:650px)_and_(max-width:1200px)]:w-[2vw] w-[4vw] h-[1.7vh] lg:w-[1.5vw] lg:h-[2.8vh]"
              />
              <p className="text-ink popins-contact text-[0.9rem] lg:text-[1rem]">
                {email.address}
              </p>
            </a>
          </div>
        </div>
        <div className="bg-ink h-px pr-[9rem]"></div>
        <div className="flex gap-[20px] lg:mt-[40px]">
          <p className="popins text-ink text-[1rem]">
            Follow for More
          </p>
          <div className="flex gap-[12px] place-items-center">
            <a
              href={socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={yt}
                className="w-[5vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[4vh] [@media(min-width:650px)_and_(max-width:1200px)]:w-[2vw] h-[2vh] md:w-[3vw] md:h-[2vh] lg:w-[1.1vw] lg:h-[2vh]"
                alt="YouTube"
              />
            </a>
            <a
              href={socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={fb}
                className="w-[5vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[6vh] [@media(min-width:650px)_and_(max-width:1200px)]:w-[3vw] h-[2.6vh] md:w-[3vw] md:h-[2vh] lg:w-[1.3vw] lg:h-[2.9vh]"
                alt="Facebook"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
);

export default ContactInfo;
