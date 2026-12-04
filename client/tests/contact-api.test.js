// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../api/contact";

const valid = { name: "TEST", email: "test@example.com", phone: "9000000000", address: "TEST", message: "TEST" };

const send = (body, headers = {}) =>
  POST(
    new Request("https://site.test/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", host: "site.test", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

let script;
beforeEach(() => {
  script = vi.fn(async () => new Response('{"result":"success"}'));
  vi.stubGlobal("fetch", script);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => vi.unstubAllGlobals());

const sentFields = () => Object.fromEntries(new URLSearchParams(script.mock.calls[0][1].body));

describe("contact function", () => {
  it("passes a valid enquiry to the script with the same column names", async () => {
    expect((await send(valid)).status).toBe(200);
    expect(sentFields()).toEqual({ Email: valid.email, Name: "TEST", Phone: valid.phone, Address: "TEST", Message: "TEST" });
  });

  it("stops spreadsheet formulas", async () => {
    await send({ ...valid, name: "=HYPERLINK(1)", message: "+1" });
    expect(sentFields().Name).toBe("'=HYPERLINK(1)");
    expect(sentFields().Message).toBe("'+1");
  });

  it.each([
    ["missing field", { ...valid, name: " " }, "name"],
    ["bad email", { ...valid, email: "abc" }, "email"],
    ["bad phone", { ...valid, phone: "0000000000" }, "phone"],
    ["too long", { ...valid, message: "a".repeat(2001) }, "message"],
  ])("rejects: %s", async (_, body, field) => {
    const response = await send(body);
    expect(response.status).toBe(400);
    expect((await response.json()).field).toBe(field);
    expect(script).not.toHaveBeenCalled();
  });

  it("drops spam that fills the hidden field", async () => {
    expect((await send({ ...valid, website_url_hp: "x" })).status).toBe(200);
    expect(script).not.toHaveBeenCalled();
  });

  it("refuses other sites, other formats and bad JSON", async () => {
    expect((await send(valid, { origin: "https://evil.test" })).status).toBe(403);
    expect((await send(valid, { "content-type": "text/plain" })).status).toBe(415);
    expect((await send("{")).status).toBe(400);
    expect(script).not.toHaveBeenCalled();
  });

  it.each([
    ["an error status", () => new Response("", { status: 500 })],
    ["an error page with status 200", () => new Response("<title>Error</title>")],
    ["an error reply", () => new Response('{"result":"error"}')],
    ["no answer", () => Promise.reject(new TypeError("down"))],
  ])("reports failure on %s", async (_, answer) => {
    script.mockImplementation(async () => answer());
    expect((await send(valid)).status).toBe(502);
  });
});
