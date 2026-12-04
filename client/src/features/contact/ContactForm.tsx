import { maxLength } from "../../../shared/contact";
import FormStatusMessage from "./FormStatusMessage";
import useContactForm from "./useContactForm";

const ContactForm = () => {
  const { formData, status, trap, setTrap, handleChange, handleSubmit } = useContactForm();
  const isSubmitting = status.state === "submitting";

  // names, limits and error state shared by every field
  const field = (name: keyof typeof maxLength, label: string) => ({
    name,
    value: formData[name],
    onChange: handleChange,
    maxLength: maxLength[name],
    "aria-label": label,
    "aria-invalid": status.state === "invalid" && status.field === name,
    "aria-describedby": status.state === "invalid" && status.field === name ? "contact-status" : undefined,
  });

  return (
    <div className="w-[90vw] lg:w-[30vw] lg:px-0 pl-[12px] lg:pl-[20px]">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="w-full lg:w-[30vw] flex flex-col"
      >
        <div className="flex flex-wrap w-full gap-2 lg:gap-5">
          <input
            type="text"
            {...field("name", "Name")}
            autoComplete="name"
            placeholder="Name"
            className="px-3 lg:px-4 [@media(min-width:650px)_and_(max-width:1200px)]:h-[10vh] [@media(min-width:300px)_and_(max-width:400px)]:h-[5vh] w-[40vw] h-[4vh] lg:w-[13vw] lg:h-[7vh] border rounded-md placeholder:text-sm lg:placeholder:text-base"
          />
          <input
            type="email"
            {...field("email", "Email")}
            autoComplete="email"
            placeholder="Email"
            className="px-3 lg:px-4 w-[40vw] [@media(min-width:300px)_and_(max-width:400px)]:h-[5vh] [@media(min-width:650px)_and_(max-width:1200px)]:h-[10vh] h-[4vh] lg:w-[13vw] lg:h-[7vh] border rounded-md placeholder:text-sm lg:placeholder:text-base"
          />
          <div className="flex items-center px-3 lg:px-4 w-[40vw] [@media(min-width:300px)_and_(max-width:400px)]:h-[5vh] [@media(min-width:650px)_and_(max-width:1200px)]:h-[10vh] h-[4vh] lg:w-[13vw] lg:h-[7vh] border rounded-md bg-white">
            <span className="text-gray-500 mr-1">+91</span>
            <input
              type="tel"
              {...field("phone", "Mobile number, 10 digits")}
              autoComplete="tel-national"
              inputMode="numeric"
              placeholder="Phone"
              className="outline-none w-full placeholder:text-sm lg:placeholder:text-base"
            />
          </div>
          <input
            type="text"
            {...field("address", "Address")}
            autoComplete="street-address"
            placeholder="Address"
            className="px-3 lg:px-4 w-[40vw] [@media(min-width:300px)_and_(max-width:400px)]:h-[5vh] [@media(min-width:650px)_and_(max-width:1200px)]:h-[10vh] h-[4vh] lg:w-[13vw] lg:h-[7vh] border rounded-md placeholder:text-sm lg:placeholder:text-base"
          />
        </div>
        {/* spam trap: hidden from people, filled by bots */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <input type="text" name="website_url_hp" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
        </div>
        <textarea
          {...field("message", "Message")}
          className="lg:w-[27.2vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[25vh] w-[82vw] lg:h-[14vh] p-3 rounded-md mt-5 border"
          placeholder="Message"
        ></textarea>
        <div className="w-full lg:w-[27.2vw] flex justify-end mt-[33px]">
          <button
            disabled={isSubmitting}
            className={`contactUSBannerFormButton font-semibold text-ink w-[60vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[10vh] h-[4vh] lg:w-[9vw] lg:h-[6vh] rounded-md bg-primary mx-auto lg:mx-0  transition duration-300 transform 
             ${
               isSubmitting
                 ? "bg-[#f1d36a] opacity-70 cursor-not-allowed"
                 : "bg-primary hover:bg-[#ffcf00] hover:scale-105 hover:shadow-lg cursor-pointer"
             }
hover:bg-[#ffcf00] hover:scale-105 hover:shadow-lg cursor-pointer`}
          >
            {isSubmitting ? "Sending..." : "Send Now"}
          </button>
        </div>
        <FormStatusMessage status={status} />
      </form>
    </div>
  );
};

export default ContactForm;
