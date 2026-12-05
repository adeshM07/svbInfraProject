import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import svbLogo from "../../assets/brand/SVB_Logo.png";
import { mainLinks } from "../../config/navigation";
import useHeaderScroll from "../../hooks/useHeaderScroll";

const MobileHeader = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  // the header stays put on phones: hiding it left an empty strip at the top
  const { atTop } = useHeaderScroll(isHome);
  // see-through over the home page video
  const clear = isHome && atTop && !open;

  useEffect(() => setOpen(false), [location.key]);

  // While the menu is open the page behind it does not scroll, and Escape closes it
  useEffect(() => {
    if (!open) return undefined;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <header className={`popins fixed inset-x-0 top-0 z-999 text-white transition-colors duration-300 ${clear ? "bg-transparent" : "bg-ink"}`}>
      <div className="flex h-[68px] items-center justify-between gap-3 px-4">
        <Link to="/">
          <img src={svbLogo} alt="SVB Infra Projects" className="h-10 w-auto" />
        </Link>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
            Contact Us
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-menu" className="flex h-11 w-11 items-center justify-center">
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Main" inert={!open} className={`overflow-hidden bg-ink transition-all duration-300 ${open ? "max-h-[80vh]" : "max-h-0"}`}>
        <ul className="flex flex-col border-t border-white/15 px-4 pb-4 text-[17px] font-medium">
          {mainLinks.map((link) => (
            <li key={link.to} className="border-b border-white/15 last:border-0">
              <Link to={link.to} className="block py-3">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default MobileHeader;
