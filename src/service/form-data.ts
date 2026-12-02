import type { ApiImagem } from "@/types/dominio";

function isImagem(value: unknown): value is ApiImagem {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as ApiImagem).uri === "string"
  );
}

/**
 * Monta `multipart/form-data` para os endpoints `[FromForm]` da API.
 * Campos nulos/undefined são omitidos e arrays viram chaves repetidas.
 */
export function toFormData(fields: object): FormData {
  const form = new FormData();

  for (const [key, value] of Object.entries(fields) as [string, unknown][]) {
    if (value === null || value === undefined) continue;

    if (Array.isArray(value)) {
      for (const item of value) {
        form.append(key, String(item));
      }
      continue;
    }

    if (typeof value === "boolean" || typeof value === "number") {
      form.append(key, String(value));
      continue;
    }

    if (typeof value === "string") {
      form.append(key, value);
      continue;
    }

    if (isImagem(value)) {
      form.append(key, value as unknown as Blob);
    }
  }

  return form;
}
