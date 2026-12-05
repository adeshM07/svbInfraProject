import { useLocation } from "react-router-dom";
import { phones, whatsappUrl } from "../../config/site";
import useScrollProgress from "../../hooks/useScrollProgress";

// Within reach on phones; kept out of the way while the home page video fills the screen.
const ActionBar = () => {
  const { pathname } = useLocation();
  const progress = useScrollProgress();
  const hidden = pathname === "/" && progress < 0.25;

  return (
  <nav aria-label="Quick contact" inert={hidden} className={`popins fixed inset-x-0 bottom-0 z-[998] grid grid-cols-2 border-t border-[#E5E7EB] text-center font-semibold transition-transform duration-300 md:hidden ${hidden ? "translate-y-full" : ""}`}>
    <a href={phones[0].tel} className="bg-white py-3.5 text-[#171717]">
      Call
    </a>
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-primary py-3.5 text-primary-foreground">
      WhatsApp
    </a>
  </nav>
  );
};

export default ActionBar;
