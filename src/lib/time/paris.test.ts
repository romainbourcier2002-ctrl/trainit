import { describe, expect, it } from "vitest";
import { addDays, parisDay, parisTime, weekdayIndex } from "./paris";

describe("Paris time helpers", () => {
  it("handles winter and summer offsets", () => {
    expect(parisTime("2026-12-19", 9).toISOString()).toBe("2026-12-19T08:00:00.000Z");
    expect(parisTime("2026-07-01", 9).toISOString()).toBe("2026-07-01T07:00:00.000Z");
  });

  it("reads the Paris day of an instant", () => {
    expect(parisDay(new Date("2026-12-18T23:30:00Z"))).toBe("2026-12-19");
  });

  it("adds days and finds the weekday", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(weekdayIndex("2026-12-21")).toBe(0); // Monday
  });
});

describe("formatHour", () => {
  it("drops the leading zero", async () => {
    const { formatHour } = await import("./paris");
    expect(formatHour("2026-12-19T06:00:00.000Z")).toBe("7h00");
    expect(formatHour("2026-12-19T17:30:00.000Z")).toBe("18h30");
  });
});
