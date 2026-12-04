import { phones, whatsappUrl } from "../../config/site";
import type { FormStatus } from "./useContactForm";

// Always on the page, so screen readers announce what appears in it.
const FormStatusMessage = ({ status }: { status: FormStatus }) => {
  const visible = status.state !== "idle" && status.state !== "submitting";

  return (
    <p
      id="contact-status"
      role="status"
      aria-live="polite"
      className={visible ? `w-[82vw] lg:w-[27.2vw] mt-3 text-sm font-semibold ${status.state === "success" ? "text-green-700" : "text-red-700"}` : ""}
    >
      {status.state === "success" && "Thank you! We’ll notify you soon."}
      {status.state === "invalid" && status.message}
      {status.state === "failed" && (
        <>
          Your message could not be sent. Please try again, call{" "}
          <a className="underline" href={phones[0].tel}>+91 {phones[0].display}</a> or{" "}
          <a className="underline" href={whatsappUrl} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
        </>
      )}
    </p>
  );
};

export default FormStatusMessage;
