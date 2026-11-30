import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import Constants from "expo-constants";
import * as Device from "expo-device";
import { Platform } from "react-native";

export const TOKEN_STORAGE_KEY =
  process.env.EXPO_PUBLIC_TOKEN_KEY || "@dotfix:token";

function getBaseURL(): string {
  // 1. Prioridade total para a variável de ambiente (.env)
  const envUrl = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (envUrl) {
    return envUrl.endsWith("/") ? envUrl : `${envUrl}/`;
  }

  // 2. Web
  if (Platform.OS === "web") {
    return "http://localhost:5058/api/";
  }

  // 3. Emulador Android (10.0.2.2 aponta para o localhost da máquina host)
  if (Platform.OS === "android" && !Device.isDevice) {
    return "http://10.0.2.2:5058/api/";
  }

  // 4. Simulador iOS
  if (Platform.OS === "ios" && !Device.isDevice) {
    return "http://localhost:5058/api/";
  }

  // 5. Dispositivo físico na mesma rede Wi-Fi (pega o IP do servidor Expo)
  const hostUri =
    Constants.expoConfig?.hostUri ?? Constants.expoGoConfig?.debuggerHost;
  const host = hostUri?.split(":")[0];
  const isTunnelHost = host?.endsWith(".exp.direct") || host?.includes("ngrok");

  if (host && !isTunnelHost && host !== "localhost" && host !== "127.0.0.1") {
    return `http://${host}:5058/api/`;
  }

  // 6. Fallback em HTTP para evitar bloqueio de certificado autoassinado no mobile
  return Platform.OS === "android"
    ? "http://10.0.2.2:5058/api/"
    : "http://localhost:5058/api/";
}

export const api = axios.create({
  baseURL: getBaseURL(),
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);
