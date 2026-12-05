// Public business details. These are visible to every visitor, so nothing secret belongs here.
// `npm run verify:config` fails if one of these values changes by accident.
export const SITE_URL = "https://www.svbinfraprojects.com";

export const phones = [
  { display: "9900641808", tel: "tel:9900641808" },
  { display: "9980851508", tel: "tel:9980851508" },
];

export const email = {
  address: "info@svbinfraprojects.com",
  mailto: "mailto:info@svbinfraprojects.com",
};

export const whatsappUrl = "https://wa.me/919900641808";

export const socials = {
  facebook: "https://www.facebook.com/share/17Yn7q28DJ/",
  youtube: "https://www.youtube.com/@svbinfraprojects5316",
};

export const maps = {
  karnataka: "https://maps.app.goo.gl/TkDRbzDVX1RRaXATA",
  andhra: "https://maps.app.goo.gl/jQgCtc5rAtjt9jJ47",
};

export const offices = [
  { name: "Karnataka Office", map: maps.karnataka, address: "UB Tower, UB City, 24, Vittal Mallya Road, Bengaluru, Karnataka - 560001" },
  {
    name: "Andhra & Telangana Office",
    map: maps.andhra,
    address: "PCS Business Centre 40-6/3-3, Co-operative, State Bank Colony, Labbipet, Vijayawada, Andhra Pradesh - 520010",
  },
];

export const brochure = { href: "/SVB_Brochure.pdf", fileName: "SVB_Brochure.pdf" };
