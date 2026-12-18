import { describe, expect, it } from "vitest";
import { coachProfileSchema, eurosToCents, serviceSchema, slotSchema, slugify } from "./validation";

describe("coach validation", () => {
  it("builds clean slugs", () => {
    expect(slugify("  Camille Lefèvre — Coach ")).toBe("camille-lefevre-coach");
  });

  it("validates a profile", () => {
    const result = coachProfileSchema.safeParse({
      slug: "Camille L",
      headline: "Coach diplômée BPJEPS à Bordeaux",
      sports: ["musculation"],
    });
    expect(result.success && result.data.slug).toBe("camille-l");
    expect(coachProfileSchema.safeParse({ slug: "ab", headline: "x", sports: [] }).success).toBe(false);
  });

  it("rejects unknown sports and bad prices", () => {
    const base = { title: "Séance découverte", sport: "musculation", duration_minutes: 60, location_type: "salle" };
    expect(serviceSchema.safeParse({ ...base, price_euros: "45" }).success).toBe(true);
    expect(serviceSchema.safeParse({ ...base, price_euros: 2 }).success).toBe(false);
    expect(serviceSchema.safeParse({ ...base, sport: "golf", price_euros: 45 }).success).toBe(false);
  });

  it("rejects slots that end before they start", () => {
    expect(
      slotSchema.safeParse({ starts_at: "2027-01-10T10:00:00+01:00", ends_at: "2027-01-10T09:00:00+01:00" }).success,
    ).toBe(false);
  });

  it("converts euros to cents without float errors", () => {
    expect(eurosToCents(19.99)).toBe(1999);
  });
});
