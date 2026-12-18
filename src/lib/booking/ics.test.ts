import { describe, expect, it } from "vitest";
import { sessionIcs } from "./ics";

describe("sessionIcs", () => {
  it("writes UTC times and escapes text", () => {
    const ics = sessionIcs({
      id: "b1",
      title: "Séance, découverte",
      description: "Avec Camille R.",
      startsAt: "2026-12-19T08:00:00.000Z",
      endsAt: "2026-12-19T09:00:00.000Z",
      now: new Date("2026-12-18T10:00:00.000Z"),
    });
    expect(ics).toContain("DTSTART:20261219T080000Z");
    expect(ics).toContain("SUMMARY:Séance\\, découverte");
    expect(ics.split("\r\n")[0]).toBe("BEGIN:VCALENDAR");
  });
});
