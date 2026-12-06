import { describe, expect, it } from "vitest";
import { photoView, photosForView } from "@/lib/gallery";

describe("real photo gallery selection", () => {
  it("keeps rear, interior and engine images in their own views", () => {
    expect(photoView("https://example.com/BMW_Heckansicht.jpg")).toBe("rear");
    expect(photoView("https://example.com/BMW_interieur.jpg")).toBe("interior");
    expect(photoView("https://example.com/BMW_engine.jpg")).toBe("engine");
  });
  it("uses only matching photos when the requested view exists", () => {
    expect(photosForView(["BMW_front.jpg", "BMW_rear.jpg"], "rear", "BMW_front.jpg"))
      .toEqual({ images: ["BMW_rear.jpg"], available: true });
  });
  it("a missing angle falls back to the same model, not invented detail imagery", () => {
    expect(photosForView(["BMW_front.jpg", "BMW_rear.jpg"], "engine", "BMW_front.jpg"))
      .toEqual({ images: ["BMW_front.jpg", "BMW_rear.jpg"], available: false });
  });
  it("does not label an unknown camera angle as a front view", () => {
    expect(photoView("https://example.com/BMW_IMG_1234.jpg")).toBe("details");
  });
});