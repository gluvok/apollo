import { describe, expect, it } from "vitest";
import { ICON_MAP } from "../components/landing/icon-map";

describe("ICON_MAP", () => {
  it("assigns a distinct Hugeicons icon to every concept key", () => {
    const entries = Object.entries(ICON_MAP);
    const seen = new Map<unknown, string>();
    const duplicates: string[] = [];

    for (const [key, icon] of entries) {
      const existing = seen.get(icon);
      if (existing) {
        duplicates.push(`${key} duplicates ${existing}`);
      } else {
        seen.set(icon, key);
      }
    }

    expect(duplicates).toEqual([]);
  });
});
