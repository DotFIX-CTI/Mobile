import { dados, respostaToken } from "@/@types/DadosLogin";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { isAxiosError } from "axios";
import { api, TOKEN_STORAGE_KEY } from "./api";

export async function auth(dado: dados): Promise<respostaToken> {
  try {
    const response = await api.post<respostaToken | string>(
      "Autenticacao/login",
      dado,
    );

    const data = response.data;
    const token =
      typeof data === "string"
        ? data
        : (data?.token ?? (data as { Token?: string })?.Token);

    if (!token) {
      throw new Error("Token de autenticação não retornado pelo servidor.");
    }

    await AsyncStorage.setItem(TOKEN_STORAGE_KEY, token);

    return typeof data === "string" ? { token: data } : { ...data, token };
  } catch (error) {
    if (isAxiosError(error)) {
      console.log("[Auth Error]", {
        url: `${api.defaults.baseURL}Autenticacao/login`,
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
      });

      if (!error.response) {
        throw new Error(
          `Não foi possível conectar ao servidor (${api.defaults.baseURL}). Verifique se a API está rodando em HTTP e acessível na rede.`,
        );
      }

      const mensagemServidor =
        typeof error.response.data === "string"
          ? error.response.data
          : error.response.data?.message || error.response.data?.title;

      throw new Error(
        mensagemServidor || `Erro ao autenticar (Status ${error.response.status}).`,
      );
    }

    throw error;
  }
}

export async function logout(): Promise<void> {
  await AsyncStorage.removeItem(TOKEN_STORAGE_KEY);
}