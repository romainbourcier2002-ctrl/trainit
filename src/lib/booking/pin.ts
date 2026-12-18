import { randomInt, timingSafeEqual } from "node:crypto";

export const PIN_LENGTH = 6;
export const MAX_PIN_ATTEMPTS = 5;

/** Six-digit PIN the athlete gives the coach at the end of the session. */
export function generatePin(): string {
  return randomInt(0, 10 ** PIN_LENGTH).toString().padStart(PIN_LENGTH, "0");
}

export function normalizePin(input: string): string {
  return input.replace(/\s+/g, "");
}

export function isWellFormedPin(input: string): boolean {
  return new RegExp(`^[0-9]{${PIN_LENGTH}}$`).test(input);
}

/** Constant-time comparison so the PIN can't be guessed by timing. */
export function pinsMatch(expected: string, submitted: string): boolean {
  const a = Buffer.from(expected);
  const b = Buffer.from(normalizePin(submitted));
  return a.length === b.length && timingSafeEqual(a, b);
}
