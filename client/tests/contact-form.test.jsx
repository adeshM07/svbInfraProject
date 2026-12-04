import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContactForm from "../src/features/contact/ContactForm";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const fill = () => {
  const values = { Name: "TEST", Email: "test@example.com", "Mobile number, 10 digits": "9000000000", Address: "TEST", Message: "TEST" };
  for (const [label, value] of Object.entries(values)) fireEvent.change(screen.getByLabelText(label), { target: { value } });
};
const submit = () => fireEvent.click(screen.getByRole("button", { name: "Send Now" }));
const status = () => screen.getByRole("status").textContent;

describe("contact form", () => {
  it("names the problem and sends nothing", () => {
    const send = vi.fn();
    vi.stubGlobal("fetch", send);
    render(<ContactForm />);
    submit();
    expect(status()).toBe("All fields are mandatory.");
    expect(screen.getByLabelText("Name").getAttribute("aria-invalid")).toBe("true");
    expect(send).not.toHaveBeenCalled();
  });

  it("thanks the visitor and clears the form on success", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response('{"ok":true}')));
    render(<ContactForm />);
    fill();
    submit();
    await waitFor(() => expect(status()).toContain("Thank you"));
    expect(screen.getByLabelText("Name").value).toBe("");
  });

  it.each([
    ["the server fails", async () => new Response('{"ok":false}', { status: 502 })],
    ["the reply is not from the function", async () => new Response("<html></html>")],
    ["the network is down", async () => Promise.reject(new TypeError("offline"))],
  ])("keeps the typed text when %s", async (_, answer) => {
    vi.stubGlobal("fetch", vi.fn(answer));
    render(<ContactForm />);
    fill();
    submit();
    await waitFor(() => expect(status()).toContain("could not be sent"));
    expect(screen.getByLabelText("Name").value).toBe("TEST");
    expect(screen.getByRole("button", { name: "Send Now" }).disabled).toBe(false);
  });
});
