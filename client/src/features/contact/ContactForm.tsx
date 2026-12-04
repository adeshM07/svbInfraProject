import useContactForm from "./useContactForm";

const ContactForm = () => {
  const { formData, isSubmitting, handleChange, handleSubmit } = useContactForm();

  return (
    <div className="w-[90vw] lg:w-[30vw] lg:px-0 pl-[12px] lg:pl-[20px]">
      <form
        action=""
        onSubmit={handleSubmit}
        className="w-full lg:w-[30vw] flex flex-col"
      >
        <div className="flex flex-wrap w-full gap-2 lg:gap-5">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="px-3 lg:px-4 [@media(min-width:650px)_and_(max-width:1200px)]:h-[10vh] [@media(min-width:300px)_and_(max-width:400px)]:h-[5vh] w-[40vw] h-[4vh] lg:w-[13vw] lg:h-[7vh] border rounded-md placeholder:text-sm lg:placeholder:text-base"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="px-3 lg:px-4 w-[40vw] [@media(min-width:300px)_and_(max-width:400px)]:h-[5vh] [@media(min-width:650px)_and_(max-width:1200px)]:h-[10vh] h-[4vh] lg:w-[13vw] lg:h-[7vh] border rounded-md placeholder:text-sm lg:placeholder:text-base"
          />
          <div className="flex items-center px-3 lg:px-4 w-[40vw] [@media(min-width:300px)_and_(max-width:400px)]:h-[5vh] [@media(min-width:650px)_and_(max-width:1200px)]:h-[10vh] h-[4vh] lg:w-[13vw] lg:h-[7vh] border rounded-md bg-white">
            <span className="text-gray-500 mr-1">+91</span>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="outline-none w-full placeholder:text-sm lg:placeholder:text-base"
            />
          </div>
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="px-3 lg:px-4 w-[40vw] [@media(min-width:300px)_and_(max-width:400px)]:h-[5vh] [@media(min-width:650px)_and_(max-width:1200px)]:h-[10vh] h-[4vh] lg:w-[13vw] lg:h-[7vh] border rounded-md placeholder:text-sm lg:placeholder:text-base"
          />
        </div>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          className="lg:w-[27.2vw] [@media(min-width:650px)_and_(max-width:1200px)]:h-[25vh] w-[82vw] lg:h-[14vh] p-3 rounded-md mt-5 border"
          placeholder="Message"
          id=""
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
      </form>
    </div>
  );
};

export default ContactForm;
