// Guards public business values against accidental edits.
import { readFileSync } from "node:fs";
import * as site from "../src/config/site.ts";

const expected = {
  SITE_URL: "https://www.svbinfraprojects.com",
  "phones.0.tel": "tel:9900641808",
  "phones.1.tel": "tel:9980851508",
  "email.address": "info@svbinfraprojects.com",
  whatsappUrl: "https://wa.me/919900641808",
  "socials.facebook": "https://www.facebook.com/share/17Yn7q28DJ/",
  "socials.youtube": "https://www.youtube.com/@svbinfraprojects5316",
  "maps.karnataka": "https://maps.app.goo.gl/TkDRbzDVX1RRaXATA",
  "maps.andhra": "https://maps.app.goo.gl/jQgCtc5rAtjt9jJ47",
  "brochure.href": "/SVB_Brochure.pdf",
};

const failed = Object.entries(expected).filter(
  ([path, value]) => path.split(".").reduce((obj, key) => obj?.[key], site) !== value,
);

// the Apps Script address now lives in the server function
const server = readFileSync(new URL("../api/contact.ts", import.meta.url), "utf8");
if (!server.includes("https://script.google.com/macros/s/AKfycbxP-roj2iur4-w4nHWJ8lqp8y7mWy9APEnllJ3_77_CnfaHVeOcPFpLCXFa9dT3Bm1qRg/exec")) failed.push(["contact script URL"]);

if (failed.length) {
  console.error("Changed values:", failed.map(([path]) => path).join(", "));
  process.exit(1);
}
console.log(`${Object.keys(expected).length + 1} values unchanged`);
