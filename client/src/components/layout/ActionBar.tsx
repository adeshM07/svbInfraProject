import { phones, whatsappUrl } from "../../config/site";

// Always within reach on phones.
const ActionBar = () => (
  <nav aria-label="Quick contact" className="popins fixed inset-x-0 bottom-0 z-[998] grid grid-cols-2 border-t border-[#E5E7EB] text-center font-semibold md:hidden">
    <a href={phones[0].tel} className="bg-white py-3.5 text-[#171717]">
      Call
    </a>
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-primary py-3.5 text-primary-foreground">
      WhatsApp
    </a>
  </nav>
);

export default ActionBar;
