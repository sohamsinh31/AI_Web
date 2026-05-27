"use client";

const normalizeUrl = (value?: string) => value?.replace(/\/+$/, "") || "";

const trimPath = (value?: string) => {
  if (!value) {
    return "";
  }

  return value.replace(/^\/+/, "");
};

export const getGatewayBaseUrl = () => normalizeUrl(process.env.NEXT_PUBLIC_BACKEND);

export const buildGatewayUrl = (path = "") => {
  const base = getGatewayBaseUrl();
  const normalizedPath = trimPath(path);

  if (!base) {
    return normalizedPath ? `/${normalizedPath}` : "";
  }

  return normalizedPath ? `${base}/${normalizedPath}` : base;
};

export const buildAuthUrl = (path = "") => buildGatewayUrl(`api/auth/${trimPath(path)}`);

export const buildAiUrl = (path = "") => buildGatewayUrl(`api/ai/${trimPath(path)}`);
