import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../src/app/App";

const routes = [
  "/",
  "/about-us",
  "/services",
  "/our-fleet-2",
  "/portfolio",
  "/contact",
  "/hse",
  "/ese",
  "/rep",
  "/srp",
  "/ds",
  "/does-not-exist",
];

const open = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

afterEach(cleanup);

describe("every route", () => {
  it.each(routes)("%s renders content", async (path) => {
    const { container } = open(path);
    await waitFor(() => expect(container.querySelector("#footer")).not.toBeNull(), { timeout: 10000 });
    expect(container.textContent.length).toBeGreaterThan(100);
  });

  it("every internal link points to a real page", async () => {
    const targets = new Set();
    for (const path of routes) {
      const { container, unmount } = open(path);
      await waitFor(() => expect(container.querySelector("#footer")).not.toBeNull(), { timeout: 10000 });
      container.querySelectorAll('a[href^="/"]').forEach((a) => targets.add(a.getAttribute("href")));
      unmount();
    }
    const files = [".pdf"];
    for (const href of targets) {
      if (files.some((ext) => href.endsWith(ext))) continue;
      const { container, unmount } = open(href.split("#")[0]);
      await waitFor(() => expect(container.querySelector("#footer")).not.toBeNull(), { timeout: 10000 });
      expect(container.textContent, `link ${href}`).not.toContain("Page Not Found");
      unmount();
    }
  });
});
