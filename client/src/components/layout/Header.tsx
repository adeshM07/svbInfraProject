import { useEffect, useState } from "react";
import ButtonLink from "../ui/ButtonLink";
import NavItem from "../ui/NavItem";
import useHeaderScroll from "../../hooks/useHeaderScroll";
import { Menu, X } from "lucide-react";
import svbLogo from "../../assets/brand/SVB_Logo.png";
import { mainLinks } from "../../config/navigation";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const { visible: showHeader, atTop: isAtTop } = useHeaderScroll(isHome);

  // Close mobile menu on any navigation, including #section links
  useEffect(() => {
    setOpen(false);
  }, [location.key]);

  // While the menu is open the page behind it does not scroll, and Escape closes it
  useEffect(() => {
    if (!open) return undefined;
    const close = (event: KeyboardEvent | UIEvent) => {
      if ("key" in event ? event.key === "Escape" : window.innerWidth >= 1024) setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    window.addEventListener("resize", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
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
        className="py-6 text-white mx-auto px-3 sm:px-5 xl:px-30 flex items-center justify-between"
      >
        {/* LOGO */}
        <Link to="/">
          <div className="w-24 h-9 sm:w-28 sm:h-11 md:w-32 md:h-12 lg:w-34.5 lg:h-13">
            <img
              src={svbLogo}
              alt="svb-logo"
              className="w-full h-full object-contain"
            />
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex gap-7 font-medium text-white">
          {mainLinks.map((link) => (
            <NavItem key={link.to} className="text-lg font-semibold" to={link.to}>
              {link.label}
            </NavItem>
          ))}
        </ul>

        {/* ACTIONS */}
        <div className="flex items-center gap-4">
          <ButtonLink to="/contact" text="Contact Us" />

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </section>

      {/* MOBILE MENU */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-screen" : "max-h-0"
        } bg-ink`}
      >
        <ul className="flex text-white flex-col px-6 py-6 gap-5 font-medium border-t border-white/10">
          {mainLinks.map((link) => (
            <NavItem key={link.to} to={link.to}>
              {link.label}
            </NavItem>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Header;
