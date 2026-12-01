export type ApiErrorKind =
  | "unauthorized"
  | "forbidden"
  | "not-found"
  | "validation"
  | "network"
  | "timeout"
  | "server"
  | "unknown";

/**
 * Formatos de erro que a API pode devolver:
 * - controllers: `{ mensagem }`
 * - ProblemDetails (ex.: FuncionarioController.Listar): `{ title, detail, errors }`
 */
export interface ApiErrorBody {
  mensagem?: string;
  message?: string;
  title?: string;
  detail?: string;
  detalhe?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}
