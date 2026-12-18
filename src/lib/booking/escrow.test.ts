import { describe, expect, it } from "vitest";

describe("cancellation and admin decision", () => {
  const start = "2026-12-20T10:00:00.000Z";
  it("allows a refund only before the coach's deadline", async () => {
    const { canAthleteCancel } = await import("./escrow");
    const booking = { status: "confirmed" as const, starts_at: start };
    expect(canAthleteCancel(booking, 24, new Date("2026-12-19T09:00:00.000Z"))).toBe(true);
    expect(canAthleteCancel(booking, 24, new Date("2026-12-19T11:00:00.000Z"))).toBe(false);
    expect(canAthleteCancel({ ...booking, status: "completed" }, 24, new Date("2026-12-01T00:00:00.000Z"))).toBe(false);
  });

  it("hands unvalidated sessions to an admin after 72 hours", async () => {
    const { needsAdminDecision } = await import("./escrow");
    const booking = { status: "confirmed" as const, ends_at: "2026-12-20T11:00:00.000Z" };
    expect(needsAdminDecision(booking, new Date("2026-12-23T10:00:00.000Z"))).toBe(false);
    expect(needsAdminDecision(booking, new Date("2026-12-23T12:00:00.000Z"))).toBe(true);
    expect(needsAdminDecision({ ...booking, status: "completed" }, new Date("2027-01-01T00:00:00.000Z"))).toBe(false);
  });
});
