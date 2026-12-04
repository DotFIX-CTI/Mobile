import axios from "axios";

import { toApiError } from "./api-error";
import { getApiBaseUrl } from "./config";

let authToken: string | null = null;
let unauthorizedHandler: (() => void) | null = null;

/** Mantém o token em memória para evitar leitura de storage a cada requisição. */
export function setAuthToken(token: string | null): void {
  authToken = token;
}

/** Registra a reação global a `401` (a API não possui refresh token). */
export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}


console.log(getApiBaseUrl());
// eslint-disable-next-line import/no-named-as-default-member -- axios expõe `create` no export default
export const http = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 15000,
  headers: {
    Accept: "application/json",
  },
});


http.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const apiError = toApiError(error);

    if (apiError.kind === "unauthorized") {
      unauthorizedHandler?.();
    }

    return Promise.reject(apiError);
  },
);
