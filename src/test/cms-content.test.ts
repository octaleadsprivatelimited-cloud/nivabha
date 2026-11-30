import { describe, expect, it } from "vitest";
import { defaultContent } from "@/lib/cms-content";
import { parseCmsContent } from "@/lib/cms-compat";
import { cmsContentSchema, enquirySchema } from "@/lib/cms-schema";

describe("CMS content validation", () => {
  it("accepts the starter content that serves the public site", () => {
    expect(cmsContentSchema.safeParse(defaultContent).success).toBe(true);
  });

  it("rejects unsafe image URLs before publishing", () => {
    const unsafe = structuredClone(defaultContent);
    unsafe.home.slides[0]!.image = "javascript:alert(1)";
    expect(cmsContentSchema.safeParse(unsafe).success).toBe(false);
  });

  it("rejects oversized enquiry messages", () => {
    const input = {
      name: "A User",
      phone: "9876543210",
      email: "",
      service: "Home Theater Design",
      location: "Hyderabad",
      message: "x".repeat(1001),
    };
    expect(enquirySchema.safeParse(input).success).toBe(false);
  });

  it("upgrades older saved content while preserving edited fields", () => {
    const legacy = structuredClone(defaultContent);
    legacy.home.introTitle = "A custom heading";
    legacy.about.vision = "A custom vision";
    Reflect.deleteProperty(legacy.home, "sectionTitles");
    Reflect.deleteProperty(legacy.home, "beforeAfter");
    Reflect.deleteProperty(legacy.about, "expertise");
    Reflect.deleteProperty(legacy.about, "process");
    Reflect.deleteProperty(legacy.gallery, "videoDescription");
    Reflect.deleteProperty(legacy.contact, "formTitle");

    const parsed = parseCmsContent(legacy);
    expect(parsed?.home.introTitle).toBe("A custom heading");
    expect(parsed?.about.vision).toBe("A custom vision");
    expect(parsed?.home.sectionTitles).toEqual(defaultContent.home.sectionTitles);
    expect(parsed?.home.beforeAfter).toEqual(defaultContent.home.beforeAfter);
    expect(parsed?.about.expertise).toEqual(defaultContent.about.expertise);
    expect(parsed?.about.process).toEqual(defaultContent.about.process);
    expect(parsed?.gallery.videoDescription).toBe(defaultContent.gallery.videoDescription);
    expect(parsed?.contact.formTitle).toBe(defaultContent.contact.formTitle);
  });
});
