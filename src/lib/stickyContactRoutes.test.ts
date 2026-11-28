import { describe, expect, it } from "vitest";
import { hasMobileContactBar } from "./stickyContactRoutes";

describe("public mobile contact placement", () => {
  it("reuses the existing WhatsApp slot on every sticky-bar page", () => {
    for (const path of ["/", "/december-cleanup", "/services", "/services/managed-it", "/industries", "/industries/schools"]) {
      expect(hasMobileContactBar(path)).toBe(true);
    }
  });
  it("allows a mobile floating contact on public pages without a bar", () => {
    for (const path of ["/projects", "/about", "/case-studies/sun-international-head-office", "/managed-it", "/shop"]) {
      expect(hasMobileContactBar(path)).toBe(false);
    }
  });
});