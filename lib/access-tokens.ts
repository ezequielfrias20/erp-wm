import { createHash, randomBytes } from "crypto";

/**
 * Códigos de un solo uso para activar o restablecer una cuenta (`wm.profile_access_tokens`).
 * El código viaja sólo en el enlace del correo; la base guarda su huella SHA-256.
 */
export type AccessTokenPurpose = "invite" | "reset";

/** Cuenta nueva: 7 días para activarla. Restablecer el acceso: 24 horas. */
export const ACCESS_TOKEN_TTL_MS: Record<AccessTokenPurpose, number> = {
  invite: 7 * 24 * 60 * 60 * 1000,
  reset: 24 * 60 * 60 * 1000,
};

export function hashAccessToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

/** 32 bytes aleatorios en base64url (43 caracteres). */
export function newAccessToken(): string {
  return randomBytes(32).toString("base64url");
}

export function isAccessTokenShape(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9_-]{43}$/.test(value);
}

export function accessTokenExpiry(purpose: AccessTokenPurpose, now = Date.now()): string {
  return new Date(now + ACCESS_TOKEN_TTL_MS[purpose]).toISOString();
}
