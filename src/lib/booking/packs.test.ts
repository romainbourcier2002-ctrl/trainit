import { describe, expect, it } from "vitest";
import { canUsePack, nextSessionShareCents, packExpiry, sessionsLeft } from "./packs";

const pack = { session_count: 3, price_cents: 10000 };
const booked = (price_cents: number, status: "confirmed" | "completed" | "cancelled" | "refunded" = "confirmed") => ({
  price_cents,
  status,
});

describe("packs", () => {
  it("splits the price so that shares add up exactly", () => {
    const first = nextSessionShareCents(pack, []);
    const second = nextSessionShareCents(pack, [booked(first)]);
    const third = nextSessionShareCents(pack, [booked(first), booked(second)]);
    expect([first, second, third]).toEqual([3333, 3333, 3334]);
    expect(first + second + third).toBe(10000);
  });

  it("gives a cancelled session back to the pack", () => {
    expect(sessionsLeft(pack, [booked(3333, "cancelled"), booked(3333)])).toBe(2);
    expect(nextSessionShareCents(pack, [booked(3333, "cancelled"), booked(3333)])).toBe(3333);
  });

  it("counts refunded sessions as used", () => {
    expect(sessionsLeft(pack, [booked(3333, "refunded")])).toBe(2);
  });

  it("can only be used while paid, not expired and not empty", () => {
    const now = new Date("2026-12-19T12:00:00Z");
    const paid = { ...pack, status: "paid" as const, expires_at: "2027-04-19T12:00:00Z" };
    expect(canUsePack(paid, [], now)).toBe(true);
    expect(canUsePack({ ...paid, expires_at: "2026-12-01T00:00:00Z" }, [], now)).toBe(false);
    expect(canUsePack({ ...paid, status: "pending_payment" }, [], now)).toBe(false);
    expect(canUsePack(paid, [booked(1), booked(1), booked(1)], now)).toBe(false);
    expect(nextSessionShareCents(pack, [booked(1), booked(1), booked(1)])).toBe(0);
  });

  it("expires after the given number of months", () => {
    expect(packExpiry(new Date("2026-12-19T10:00:00Z"), 4).toISOString()).toBe("2027-04-19T10:00:00.000Z");
  });
});
