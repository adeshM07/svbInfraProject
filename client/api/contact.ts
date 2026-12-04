// Vercel function: checks an enquiry and passes it to the Google Apps Script that fills the sheet.
// The script and the sheet columns are unchanged.
import { emptyContact, findProblem, type ContactData, type ContactField } from "../shared/contact.js";

// CONTACT_SCRIPT_URL can override this without a code change.
const DEFAULT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxP-roj2iur4-w4nHWJ8lqp8y7mWy9APEnllJ3_77_CnfaHVeOcPFpLCXFa9dT3Bm1qRg/exec";

const MAX_BODY = 10_000;

const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

// A value starting with these characters would be run as a formula by the spreadsheet.
export const asText = (value: string) => (/^[=+\-@\t\r]/.test(value) ? `'${value}` : value);

// Apps Script often answers errors with status 200, so the body is checked too.
export const scriptFailed = (body: string) => {
  try {
    const json = JSON.parse(body);
    return json?.ok === false || json?.success === false || json?.result === "error" || json?.status === "error";
  } catch {
    return /<title>\s*Error\s*<\/title>|Script function not found|accounts\.google\.com|Authorization is required/i.test(body);
  }
};

const fromSameSite = (request: Request) => {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? new URL(request.url).host;
  return URL.canParse(origin) && new URL(origin).host === host;
};

export async function POST(request: Request) {
  if (!fromSameSite(request)) return reply(403, { ok: false });
  if (!request.headers.get("content-type")?.includes("application/json")) return reply(415, { ok: false });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, { ok: false });

  let input: Record<string, unknown>;
  try {
    input = JSON.parse(raw) ?? {};
  } catch {
    return reply(400, { ok: false });
  }

  // Hidden field that people never see; automated spam fills it. Pretend it worked.
  if (input.website_url_hp) return reply(200, { ok: true });

  const data = Object.fromEntries(
    (Object.keys(emptyContact) as ContactField[]).map((field) => [
      field,
      typeof input[field] === "string" ? (input[field] as string).trim() : "",
    ]),
  ) as ContactData;

  const problem = findProblem(data);
  if (problem) return reply(400, { ok: false, ...problem });

  try {
    const response = await fetch(process.env.CONTACT_SCRIPT_URL || DEFAULT_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        Email: asText(data.email),
        Name: asText(data.name),
        Phone: data.phone,
        Address: asText(data.address),
        Message: asText(data.message),
      }).toString(),
      signal: AbortSignal.timeout(10_000),
    });
    const body = await response.text();
    if (!response.ok || scriptFailed(body)) {
      // only the status is logged, never what the visitor typed
      console.error("contact: script rejected the request, status", response.status);
      return reply(502, { ok: false });
    }
  } catch (error) {
    console.error("contact: script unreachable", error instanceof Error ? error.name : "");
    return reply(502, { ok: false });
  }

  return reply(200, { ok: true });
}
