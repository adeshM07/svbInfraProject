import { WhatsAppIcon } from "../component/common/icons";
import { whatsappUrl } from "../config/site";

const WhatsAppFloat = () => (
  <a
    href={whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with us on WhatsApp"
    className="fixed bottom-10 right-5 z-[9999]"
  >
    <div className="rounded-full flex items-center justify-center transition">
      <WhatsAppIcon
        className="text-green-500
          [@media(min-width:300px)_and_(max-width:700px)]:text-[2.5rem]
          text-[4rem] xl:text-[3.4rem] 2xl:text-[4rem]"
      />
    </div>
  </a>
);

export default WhatsAppFloat;
