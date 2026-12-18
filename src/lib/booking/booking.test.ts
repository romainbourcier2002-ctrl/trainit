import { describe, expect, it } from "vitest";
import { canTransition, canValidateSession, coachPayoutCents } from "./escrow";
import { generatePin, isWellFormedPin, pinsMatch } from "./pin";

describe("pin", () => {
  it("generates six-digit PINs", () => {
    for (let i = 0; i < 200; i++) {
      expect(isWellFormedPin(generatePin())).toBe(true);
    }
  });

  it("compares PINs and ignores spaces", () => {
    expect(pinsMatch("012345", "012 345")).toBe(true);
    expect(pinsMatch("012345", "012346")).toBe(false);
    expect(pinsMatch("012345", "12345")).toBe(false);
  });
});

describe("escrow", () => {
  it("only releases funds from a paid booking", () => {
    expect(canTransition("confirmed", "completed")).toBe(true);
    expect(canTransition("pending_payment", "completed")).toBe(false);
    expect(canTransition("refunded", "completed")).toBe(false);
  });

  it("pays the coach the price minus the platform fee", () => {
    expect(coachPayoutCents({ price_cents: 5000, platform_fee_cents: 0 })).toBe(5000);
    expect(coachPayoutCents({ price_cents: 5000, platform_fee_cents: 500 })).toBe(4500);
  });

  it("validates a session only after it has started", () => {
    const now = new Date("2027-01-10T10:00:00Z");
    expect(
      canValidateSession({ status: "confirmed", starts_at: "2027-01-10T09:00:00Z" }, now),
    ).toBe(true);
    expect(
      canValidateSession({ status: "confirmed", starts_at: "2027-01-10T11:00:00Z" }, now),
    ).toBe(false);
    expect(
      canValidateSession({ status: "pending_payment", starts_at: "2027-01-10T09:00:00Z" }, now),
    ).toBe(false);
  });
});
