import Constants from "expo-constants";
import * as Device from "expo-device";
import { Platform } from "react-native";

const DEFAULT_PORT = "5058";

function getConfiguredUrl(): string | null {
  const envUrl = process.env.EXPO_PUBLIC_API_URL?.trim();
  return envUrl ? envUrl : null;
}

function getPort(): string {
  return process.env.EXPO_PUBLIC_API_PORT?.trim() || DEFAULT_PORT;
}

function getExpoHost(): string | null {
  const hostUri =
    Constants.expoConfig?.hostUri ?? Constants.expoGoConfig?.debuggerHost;
  const host = hostUri?.split(":")[0]?.trim();

  if (!host || host === "localhost" || host === "127.0.0.1") return null;
  if (host.endsWith(".exp.direct") || host.includes("ngrok")) return null;

  return host;
}

function resolveLanOrigin(): string {
  const port = getPort();

  if (Platform.OS === "web") return `http://localhost:${port}`;
  if (Platform.OS === "android" && !Device.isDevice) {
    return `http://10.0.2.2:${port}`;
  }
  if (Platform.OS === "ios" && !Device.isDevice) {
    return `http://localhost:${port}`;
  }

  const expoHost = getExpoHost();
  if (expoHost) return `http://${expoHost}:${port}`;

  return Platform.OS === "android"
    ? `http://10.0.2.2:${port}`
    : `http://localhost:${port}`;
}

/** Origem da API sem `/api` — usada para montar URLs de mídia (ex.: `imgUrl`). */
export function getApiOrigin(): string {
  const configured = getConfiguredUrl();
  if (configured) {
    return configured.replace(/\/+$/, "").replace(/\/api$/i, "");
  }
  return resolveLanOrigin();
}

/** Base URL usada pelo axios (termina com `/`). */
export function getApiBaseUrl(): string {
  const configured = getConfiguredUrl();
  if (configured) {
    return configured.endsWith("/") ? configured : `${configured}/`;
  }
  return `${resolveLanOrigin()}/api/`;
}

