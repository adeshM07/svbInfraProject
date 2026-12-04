// jsdom has no layout engine, so the browser features the pages use are stubbed.
import { vi } from "vitest";

class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

// server tests run without a window
if (typeof window !== "undefined") {
  globalThis.IntersectionObserver = IntersectionObserverStub;
  window.scrollTo = vi.fn();
  window.HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve());
  window.HTMLMediaElement.prototype.pause = vi.fn();
}
