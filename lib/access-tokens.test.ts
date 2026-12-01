import { describe, expect, it } from "vitest";
import {
  ACCESS_TOKEN_TTL_MS,
  accessTokenExpiry,
  hashAccessToken,
  isAccessTokenShape,
  newAccessToken,
} from "./access-tokens";

describe("access tokens", () => {
  it("genera códigos distintos con la forma esperada", () => {
    const a = newAccessToken();
    const b = newAccessToken();
    expect(a).not.toBe(b);
    expect(isAccessTokenShape(a)).toBe(true);
  });

  it("rechaza códigos con otra forma", () => {
    expect(isAccessTokenShape("")).toBe(false);
    expect(isAccessTokenShape(undefined)).toBe(false);
    expect(isAccessTokenShape("a".repeat(42))).toBe(false);
    expect(isAccessTokenShape("a".repeat(42) + "=")).toBe(false);
  });

  it("guarda una huella hexadecimal estable de 64 caracteres", () => {
    const token = newAccessToken();
    expect(hashAccessToken(token)).toMatch(/^[0-9a-f]{64}$/);
    expect(hashAccessToken(token)).toBe(hashAccessToken(token));
    expect(hashAccessToken(token)).not.toBe(token);
  });

  it("caduca en 7 días la invitación y en 24 horas el restablecimiento", () => {
    const now = Date.UTC(2026, 11, 1);
    expect(Date.parse(accessTokenExpiry("invite", now)) - now).toBe(ACCESS_TOKEN_TTL_MS.invite);
    expect(Date.parse(accessTokenExpiry("reset", now)) - now).toBe(24 * 60 * 60 * 1000);
  });
});
