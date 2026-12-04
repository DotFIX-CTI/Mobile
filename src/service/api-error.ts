import { isAxiosError } from "axios";

import { getApiBaseUrl } from "./config";
import type { ApiErrorBody, ApiErrorKind } from "@/types/api";

const FALLBACK_MESSAGE = "Não foi possível concluir a operação. Tente novamente.";

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly details?: unknown;

  constructor(
    kind: ApiErrorKind,
    message: string,
    options?: { status?: number; details?: unknown },
  ) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
    this.status = options?.status;
    this.details = options?.details;
  }
}

function kindForStatus(status: number): ApiErrorKind {
  if (status === 401) return "unauthorized";
  if (status === 403) return "forbidden";
  if (status === 404) return "not-found";
  if (status >= 400 && status < 500) return "validation";
  return "server";
}

function messageForKind(kind: ApiErrorKind, status: number): string {
  switch (kind) {
    case "unauthorized":
      return "Sessão expirada. Entre novamente.";
    case "forbidden":
      return "Você não tem permissão para executar esta ação.";
    case "not-found":
      return "Recurso não encontrado.";
    case "validation":
      return `Dados inválidos (código ${status}).`;
    case "server":
      return "Erro no servidor. Tente novamente em instantes.";
    default:
      return FALLBACK_MESSAGE;
  }
}

function pickMessage(data: unknown): string | null {
  if (typeof data === "string") {
    const text = data.trim();
    return text.length > 0 ? text : null;
  }
  if (!data || typeof data !== "object") return null;

  const body = data as ApiErrorBody;

  for (const candidate of [body.mensagem, body.detail, body.detalhe, body.message]) {
    if (typeof candidate === "string" && candidate.trim()) return candidate;
  }

  if (body.errors && typeof body.errors === "object") {
    const first = Object.values(body.errors)
      .flat()
      .find((message) => typeof message === "string" && message.trim());
    if (first) return first;
  }

  if (
    typeof body.title === "string" &&
    body.title.trim() &&
    !/^one or more validation/i.test(body.title)
  ) {
    return body.title;
  }

  return null;
}

/** Converte qualquer falha (axios, ApiError, Error) em um `ApiError` padronizado. */
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (isAxiosError(error)) {
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return new ApiError(
        "timeout",
        "Tempo de conexão esgotado. Verifique se a API está ativa.",
        { details: error },
      );
    }

    const response = error.response;
    console.log(error)
    if (!response) {
      const message = __DEV__
        ? `Não foi possível conectar ao servidor (${getApiBaseUrl()}). Verifique a rede e se a API está rodando.`
        : "Não foi possível conectar ao servidor. Verifique sua conexão.";
      return new ApiError("network", message, { details: error });
    }

    const kind = kindForStatus(response.status);
    const message =
      pickMessage(response.data) ?? messageForKind(kind, response.status);

    return new ApiError(kind, message, {
      status: response.status,
      details: response.data,
    });
  }

  if (error instanceof Error && error.message) {
    return new ApiError("unknown", error.message, { details: error });
  }

  return new ApiError("unknown", FALLBACK_MESSAGE);
}

export function getApiErrorMessage(error: unknown, fallback?: string): string {
  const apiError = toApiError(error);
  if (fallback && apiError.kind === "unknown") return fallback;
  return apiError.message;
}
