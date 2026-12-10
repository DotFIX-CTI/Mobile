import { ApiError } from "@/service/api-error";
import { http } from "@/service/http";
import type { LoginRequest, TokenResponse } from "@/types/dominio";

export async function login(credenciais: LoginRequest): Promise<TokenResponse> {
  const { data } = await http.post<TokenResponse>("Autenticacao/login", credenciais);

  if (!data?.token) {
    throw new ApiError("server", "Token de autenticação não retornado pelo servidor.");
  }

  return { token: data.token, usuario: data.usuario ?? null };
}

export async function loginComGoogle(idToken: string): Promise<TokenResponse> {
  const { data } = await http.post<TokenResponse>("Autenticacao/google", { idToken });

  if (!data?.token) {
    throw new ApiError("server", "Token de autenticação não retornado pelo servidor.");
  }

  return { token: data.token, usuario: data.usuario ?? null };
}

export async function solicitarCodigoRecuperacao(email: string): Promise<void> {
  await http.post("Autenticacao/esqueci-senha", { email });
}

export async function redefinirSenha(payload: {
  email: string;
  codigo: string;
  novaSenha: string;
}): Promise<void> {
  await http.post("Autenticacao/redefinir-senha", payload);
}
