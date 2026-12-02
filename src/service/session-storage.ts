import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

import type { Funcionario } from "@/types/dominio";

// SecureStore só aceita chaves com [A-Za-z0-9._-]; "@" e ":" são inválidos.
const STORAGE_KEY = "dotfix.session";
const USE_SECURE_STORE = Platform.OS !== "web";

export interface StoredSession {
  token: string;
  usuario: Funcionario | null;
}

export async function readSession(): Promise<StoredSession | null> {
  try {
    const raw = USE_SECURE_STORE
      ? await SecureStore.getItemAsync(STORAGE_KEY)
      : await AsyncStorage.getItem(STORAGE_KEY);

    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<StoredSession> | null;
    if (!parsed || typeof parsed.token !== "string" || !parsed.token) {
      return null;
    }

    return { token: parsed.token, usuario: parsed.usuario ?? null };
  } catch {
    return null;
  }
}

export async function writeSession(session: StoredSession): Promise<void> {
  const raw = JSON.stringify(session);

  if (USE_SECURE_STORE) {
    await SecureStore.setItemAsync(STORAGE_KEY, raw);
    return;
  }

  await AsyncStorage.setItem(STORAGE_KEY, raw);
}

export async function clearSession(): Promise<void> {
  if (USE_SECURE_STORE) {
    await SecureStore.deleteItemAsync(STORAGE_KEY);
    return;
  }

  await AsyncStorage.removeItem(STORAGE_KEY);
}
