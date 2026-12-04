import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import Header from "../src/components/layout/Header";

afterEach(cleanup);

it("mobile menu tells its state, locks scrolling and closes with Escape", () => {
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>,
  );
  const toggle = screen.getByRole("button", { name: "Toggle menu" });
  const menu = document.getElementById("mobile-menu");

  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(menu.hasAttribute("inert")).toBe(true);

  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  expect(menu.hasAttribute("inert")).toBe(false);
  expect(document.body.style.overflow).toBe("hidden");

  fireEvent.keyDown(window, { key: "Escape" });
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(document.body.style.overflow).toBe("");
});
