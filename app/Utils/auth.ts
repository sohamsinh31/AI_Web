"use client";

import { destroyCookie, parseCookies, setCookie } from "@/app/Utils/cookies";

export type AuthUser = {
  uid: string;
  username?: string;
  email?: string;
  type?: string;
  exp?: number;
};

type AuthResponse = Record<string, any>;

type AuthSession = {
  token: string;
  refreshToken?: string | null;
  user: AuthUser;
};

const TOKEN_COOKIE = "token";
const REFRESH_COOKIE = "refresh_token";
const SESSION_MAX_AGE = 30 * 24 * 60 * 60;

const uidKeys = [
  "uid",
  "user_id",
  "userId",
  "UserId",
  "Userid",
  "id",
  "sub",
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier",
] as const;
const usernameKeys = [
  "username",
  "userName",
  "UserName",
  "name",
  "preferred_username",
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name",
] as const;
const emailKeys = [
  "email",
  "Email",
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress",
] as const;
const typeKeys = [
  "type",
  "role",
  "Role",
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role",
] as const;

const normalizeBase64 = (value: string) => {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padding = normalized.length % 4;
  return padding === 0 ? normalized : normalized.padEnd(normalized.length + (4 - padding), "=");
};

const decodeUtf8 = (value: string) => {
  if (typeof window === "undefined") {
    return "";
  }

  const binary = window.atob(normalizeBase64(value));
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};

const encodeUtf8 = (value: string) => {
  if (typeof window === "undefined") {
    return "";
  }

  const bytes = new TextEncoder().encode(value);
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");
  return window.btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
};

const pickString = (source: Record<string, any> | null | undefined, keys: readonly string[]) => {
  if (!source) {
    return undefined;
  }

  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value.trim() !== "") {
      return value;
    }
    if (typeof value === "number") {
      return String(value);
    }
  }

  return undefined;
};

const pickNumber = (source: Record<string, any> | null | undefined, keys: readonly string[]) => {
  if (!source) {
    return undefined;
  }

  for (const key of keys) {
    const value = source[key];
    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }
    if (typeof value === "string" && value.trim() !== "") {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
  }

  return undefined;
};

export const decodeJwtPayload = (token?: string | null): Record<string, any> | null => {
  if (!token) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length < 2) {
    return null;
  }

  try {
    return JSON.parse(decodeUtf8(parts[1]));
  } catch {
    return null;
  }
};

const buildUserFromPayload = (payload: Record<string, any> | null): AuthUser | null => {
  if (!payload) {
    return null;
  }

  const uid = pickString(payload, uidKeys);
  if (!uid) {
    return null;
  }

  return {
    uid,
    username: pickString(payload, usernameKeys),
    email: pickString(payload, emailKeys),
    type: pickString(payload, typeKeys),
    exp: pickNumber(payload, ["exp"]),
  };
};

const createUnsignedJwt = (payload: Record<string, any>) => {
  const header = { alg: "none", typ: "JWT" };
  return `${encodeUtf8(JSON.stringify(header))}.${encodeUtf8(JSON.stringify(payload))}.`;
};

const createFallbackToken = (user: AuthUser) => {
  const now = Math.floor(Date.now() / 1000);
  return createUnsignedJwt({
    sub: user.uid,
    uid: user.uid,
    username: user.username,
    email: user.email,
    type: user.type ?? "user",
    iat: now,
    exp: now + SESSION_MAX_AGE,
  });
};

export const getAuthToken = () => parseCookies()[TOKEN_COOKIE] || null;

export const getRefreshToken = () => parseCookies()[REFRESH_COOKIE] || null;

export const getAuthUser = (): AuthUser | null => {
  const token = getAuthToken();
  const user = buildUserFromPayload(decodeJwtPayload(token));

  if (!user) {
    return null;
  }

  if (typeof user.exp === "number" && user.exp * 1000 <= Date.now()) {
    clearAuthSession();
    return null;
  }

  return user;
};

export const isAdminUser = (user?: Pick<AuthUser, "type"> | null) => {
  const role = user?.type?.trim().toLowerCase();
  return role === "admin";
};

export const clearAuthSession = () => {
  destroyCookie(null, TOKEN_COOKIE, { path: "/" });
  destroyCookie(null, REFRESH_COOKIE, { path: "/" });
};

export const storeAuthSession = ({ token, refreshToken, user }: AuthSession) => {
  const secure = typeof window !== "undefined" && window.location.protocol === "https:";

  setCookie(null, TOKEN_COOKIE, token, {
    maxAge: SESSION_MAX_AGE,
    path: "/",
    sameSite: "Lax",
    secure,
  });

  if (refreshToken) {
    setCookie(null, REFRESH_COOKIE, refreshToken, {
      maxAge: SESSION_MAX_AGE,
      path: "/",
      sameSite: "Lax",
      secure,
    });
  }

  return user;
};

export const buildAuthSession = (data: AuthResponse, fallbackEmail?: string): AuthSession | null => {
  const directUser = data?.user && typeof data.user === "object" ? data.user : null;
  const token =
    pickString(data, ["access_token", "accessToken", "token", "jwt"]) ??
    pickString(directUser, ["access_token", "accessToken", "token", "jwt"]);

  const refreshToken =
    pickString(data, ["refresh_token", "refreshToken"]) ??
    pickString(directUser, ["refresh_token", "refreshToken"]);

  const payload = decodeJwtPayload(token);
  const payloadUser = buildUserFromPayload(payload);
  const fallbackUser: AuthUser = {
    uid:
      payloadUser?.uid ??
      pickString(data, uidKeys) ??
      pickString(directUser, uidKeys) ??
      "",
    username:
      payloadUser?.username ??
      pickString(data, usernameKeys) ??
      pickString(directUser, usernameKeys),
    email:
      payloadUser?.email ??
      pickString(data, emailKeys) ??
      pickString(directUser, emailKeys) ??
      fallbackEmail,
    type:
      payloadUser?.type ??
      pickString(data, typeKeys) ??
      pickString(directUser, typeKeys) ??
      "user",
    exp: payloadUser?.exp ?? pickNumber(payload, ["exp"]),
  };

  if (!fallbackUser.uid) {
    return null;
  }

  return {
    token: token ?? createFallbackToken(fallbackUser),
    refreshToken,
    user: fallbackUser,
  };
};
