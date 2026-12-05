import { Link } from "react-router-dom";
import logo from "../../assets/brand/svb_logo_footer.png";
import { mainLinks, serviceLinks } from "../../config/navigation";
import { brochure, email, offices, phones, socials } from "../../config/site";

const heading = "fontMon self-start border-b-2 border-primary text-lg font-bold";

const MobileFooter = () => (
  // extra space at the bottom so the floating WhatsApp icon never covers the last line
  <footer id="footer" className="popins flex flex-col gap-7 bg-[#101010] px-5 pb-24 pt-10 text-[15px] leading-[1.65] text-[#ECECEC]">
    <div className="flex flex-col gap-3.5">
      <img src={logo} alt="SVB Infra Projects" loading="lazy" className="h-11 w-auto self-start" />
      <p>At SVB Infra Projects, we are a trusted provider of comprehensive infrastructure solutions, specializing in earthmoving, land development and project execution.</p>
      <p>Soil &amp; Rock Excavation and Infrastructure Contractors serving Bengaluru, Penukonda, Sri Sathya Sai District, and Andhra Pradesh.</p>
    </div>
    <div className="flex flex-col gap-3">
      <h2 className={heading}>Quick Links</h2>
      <ul className="grid grid-cols-2 gap-x-3">
        {mainLinks.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="block py-2 text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <div className="flex flex-col gap-3">
      <h2 className={heading}>Our Services</h2>
      <ul className="grid grid-cols-2 gap-x-3">
        {serviceLinks.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="block py-2 text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <div className="flex flex-col gap-1">
      <h2 className={`${heading} mb-2`}>Get in Touch</h2>
      {offices.map((office) => (
        <a key={office.name} className="block py-1.5" href={office.map}>
          <span className="font-semibold text-primary">{office.name}</span>
          <br />
          {office.address}
        </a>
      ))}
      {phones.map((phone) => (
        <a key={phone.tel} className="py-1.5" href={phone.tel}>+91 {phone.display}</a>
      ))}
      <a className="py-1.5" href={email.mailto}>{email.address}</a>
    </div>
    <a href={brochure.href} download={brochure.fileName} className="rounded-lg bg-primary py-3.5 text-center font-semibold text-primary-foreground">
      Download Brochure
    </a>
    <div className="flex flex-col items-center gap-2 border-t border-white/20 pt-4 text-[13px]">
      <div className="flex gap-6">
        <a href={socials.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        <a href={socials.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
      </div>
      <span>Copyright {new Date().getFullYear()} SVB Infra Projects. All rights reserved.</span>
    </div>
  </footer>
);

export default MobileFooter;
