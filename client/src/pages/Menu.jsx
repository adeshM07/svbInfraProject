import { useEffect, useState } from "react";
import ButtonLink from "../component/common/ButtonLink";
import NavItem from "../component/common/NavItem";
import useHeaderScroll from "../hooks/useHeaderScroll";
import { Menu, X } from "lucide-react";
import svbLogo from "../assets/SVB_Logo.png";
import SectionWrapper from "../component/common/SectionWrapper";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const { visible: showHeader, atTop: isAtTop } = useHeaderScroll(isHome);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <SectionWrapper>
    <div
      className={`
        fixed top-0 left-0 w-full  
        transition-all duration-300 ease-in-out
        z-999
        ${showHeader ? "translate-y-0" : "-translate-y-full"}
        ${
          isHome && isAtTop && !open
            ? "bg-transparent"
            : "bg-ink shadow-lg"
        }
      `}
    >
      <section
        className="
          py-6 text-white 
          mx-auto
        px-3 sm:px-5 xl:px-30
          flex items-center justify-between
        "
      >
        {/* LOGO */}
        <Link to="/">
          <div className="w-24 h-9 sm:w-28 sm:h-11 md:w-32 md:h-12 lg:w-34.5 lg:h-13">
            <img
              src={svbLogo}
              alt="svb-logo"
              className=" w-full h-full object-contain"
            />
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex gap-7 font-medium text-white">
          <NavItem className="text-lg font-semibold" to="/about-us">
            About Us
          </NavItem>
          <NavItem className="text-lg font-semibold" to="/services">
            Services
          </NavItem>
          <NavItem className="text-lg font-semibold" to="/our-fleet-2">
            Our Fleet
          </NavItem>
          <NavItem className="text-lg font-semibold" to="/portfolio">
            Portfolio
          </NavItem>
          <NavItem className="text-lg font-semibold" to="/gallery">
            Gallery
          </NavItem>
          <NavItem className="text-lg font-semibold" to="/hse">
            HSE
          </NavItem>
        </ul>

        {/* ACTIONS */}
        <div className="flex  items-center gap-4">
          <ButtonLink to="/contact" text="Contact Us" />

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white"
            aria-label="Toggle menu"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </section>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-screen" : "max-h-0"
        } bg-ink`}
      >
        <ul className="flex text-white flex-col px-6 py-6 gap-5 font-medium border-t border-white/10">
          <NavItem to="/about-us">About Us</NavItem>
          <NavItem to="/services">Services</NavItem>
          <NavItem to="/our-fleet-2">Our Fleet</NavItem>
          <NavItem to="/portfolio">Portfolio</NavItem>
          <NavItem to="/gallery">Gallery</NavItem>
          <NavItem to="/hse">HSE</NavItem>
        </ul>
      </div>
    </div>
    </SectionWrapper>
  );
};

export default Header;
