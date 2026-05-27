"use client";

type CookieOptions = {
  maxAge?: number;
  path?: string;
  sameSite?: "Strict" | "Lax" | "None";
  secure?: boolean;
};

const DEFAULT_PATH = "/";

export const parseCookies = (): Record<string, string> => {
  if (typeof document === "undefined" || document.cookie.trim() === "") {
    return {};
  }

  return document.cookie.split("; ").reduce<Record<string, string>>((cookies, entry) => {
    const separatorIndex = entry.indexOf("=");
    if (separatorIndex === -1) {
      return cookies;
    }

    const key = decodeURIComponent(entry.slice(0, separatorIndex));
    const value = decodeURIComponent(entry.slice(separatorIndex + 1));
    cookies[key] = value;
    return cookies;
  }, {});
};

export const setCookie = (
  _ctx: unknown,
  name: string,
  value: string,
  options: CookieOptions = {}
) => {
  if (typeof document === "undefined") {
    return;
  }

  const attributes = [`Path=${options.path ?? DEFAULT_PATH}`];

  if (typeof options.maxAge === "number") {
    attributes.push(`Max-Age=${options.maxAge}`);
  }

  if (options.sameSite) {
    attributes.push(`SameSite=${options.sameSite}`);
  }

  if (options.secure) {
    attributes.push("Secure");
  }

  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; ${attributes.join("; ")}`;
};

export const destroyCookie = (_ctx: unknown, name: string, options: CookieOptions = {}) => {
  setCookie(null, name, "", { ...options, maxAge: 0 });
};
