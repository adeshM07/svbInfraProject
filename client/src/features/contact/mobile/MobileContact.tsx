import { Page } from "../../../components/mobile/parts";
import { email, maps, phones, socials } from "../../../config/site";
import banner from "../../../assets/contact/contactUSBannerBG.webp";
import { maxLength, type ContactField } from "../../../../shared/contact";
import FormStatusMessage from "../FormStatusMessage";
import useContactForm from "../useContactForm";

const input = "w-full rounded-lg border border-[#5F6368] bg-white p-3 text-base text-[#171717] focus-visible:outline-3 focus-visible:outline-(--primary-hover)";

const offices = [
  { name: "Karnataka Office", map: maps.karnataka, address: "UB Tower, UB City, 24, Vittal Mallya Road, Bengaluru, Karnataka - 560001" },
  { name: "Andhra & Telangana Office", map: maps.andhra, address: "PCS Business Centre 40-6/3-3, Co-operative, State Bank Colony, Labbipet, Vijayawada, Andhra Pradesh - 520010" },
];

const MobileContact = () => {
  const { formData, status, trap, setTrap, handleChange, handleSubmit } = useContactForm();
  const sending = status.state === "submitting";

  const field = (name: ContactField) => ({
    id: `m-${name}`,
    name,
    value: formData[name],
    onChange: handleChange,
    maxLength: maxLength[name],
    className: input,
    "aria-invalid": status.state === "invalid" && status.field === name,
    "aria-describedby": status.state === "invalid" && status.field === name ? "contact-status" : undefined,
  });
  const label = "flex flex-col gap-1 text-sm font-medium";

  return (
    <Page>
      {/* the form covers the lowest 56px, so the bottom space is that much larger than the top */}
      <section className="relative bg-ink">
        <img src={banner} alt="" className="absolute inset-0 h-full w-full object-cover object-[65%_50%]" />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="fontMon relative px-5 pb-28 pt-14 text-[28px] font-extrabold leading-tight text-white">
          Contact SVB Infra Projects, Your Partner for Reliable <span className="text-primary">Construction Solutions</span>
        </h1>
      </section>

      <form noValidate onSubmit={handleSubmit} className="relative mx-3 -mt-14 flex flex-col gap-3.5 rounded-[14px] bg-white px-[18px] py-[22px] shadow-xl">
        <h2 className="fontMon text-[22px] font-bold">Get in touch</h2>
        <label className={label}>Name<input type="text" autoComplete="name" {...field("name")} /></label>
        <label className={label}>Email<input type="email" autoComplete="email" {...field("email")} /></label>
        <label className={label}>Mobile number (+91)<input type="tel" inputMode="numeric" autoComplete="tel-national" {...field("phone")} /></label>
        <label className={label}>Address<input type="text" autoComplete="street-address" {...field("address")} /></label>
        <label className={label}>Message<textarea rows={4} {...field("message")} /></label>
        {/* spam trap: hidden from people, filled by bots */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <input type="text" name="website_url_hp" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
        </div>
        <button type="submit" disabled={sending} className="min-h-[52px] rounded-lg bg-primary text-base font-semibold text-primary-foreground disabled:opacity-70">
          {sending ? "Sending..." : "Send Now"}
        </button>
        <FormStatusMessage status={status} />
      </form>

      <section className="flex flex-col gap-4 px-5 pb-10 pt-7">
        {offices.map((office) => (
          <a key={office.name} href={office.map} className="block rounded-xl border border-[#E5E7EB] bg-white p-4">
            <strong className="text-[#8A6200]">{office.name}</strong>
            <br />
            {office.address}
          </a>
        ))}
        <div className="grid grid-cols-2 gap-2.5 text-center text-sm font-semibold">
          {phones.map((phone) => (
            <a key={phone.tel} href={phone.tel} className="rounded-lg border-2 border-ink p-3">
              {phone.display}
            </a>
          ))}
        </div>
        <a href={email.mailto} className="text-center">{email.address}</a>
        <p className="text-center">
          Follow for More: <a href={socials.youtube} className="underline">YouTube</a> · <a href={socials.facebook} className="underline">Facebook</a>
        </p>
      </section>
    </Page>
  );
};

export default MobileContact;
