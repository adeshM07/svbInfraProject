// The built pages ship as HTML and React attaches to it. Any mismatch would redraw the page.
import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { StrictMode } from "react";
import { afterEach, describe, expect, inject, it, vi } from "vitest";
import App from "../src/app/App";

const leadingTags = /^(?:<title>[\s\S]*?<\/title>|<meta [^>]*>|<link [^>]*>)+/;

afterEach(() => {
  document.head.innerHTML = "";
  document.body.innerHTML = "";
});

describe("prerendered HTML", () => {
  it.each(Object.keys(inject("prerendered")))(
    "%s hydrates without errors",
    async (url) => {
      const html = inject("prerendered")[url];
      const head = html.match(leadingTags)?.[0] ?? "";
      expect(head).toContain("<title>");
      expect(html).toContain('id="footer"');

      window.history.pushState({}, "", url);
      document.head.innerHTML = head;
      const container = document.createElement("div");
      container.innerHTML = html.slice(head.length);
      document.body.appendChild(container);

      const errors = [];
      const consoleError = vi.spyOn(console, "error").mockImplementation((...args) => errors.push(args.map(String).join(" ")));
      globalThis.IS_REACT_ACT_ENVIRONMENT = true;
      let root;
      await act(async () => {
        root = hydrateRoot(
          container,
          <StrictMode>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </StrictMode>,
          { onRecoverableError: (error) => errors.push(error.message) },
        );
      });
      await act(() => new Promise((resolve) => setTimeout(resolve, 300)));
      consoleError.mockRestore();

      expect(errors).toEqual([]);
      expect(document.querySelectorAll("title")).toHaveLength(1);
      await act(async () => root.unmount());
    },
    20000,
  );
});
