import { getApiOrigin } from "./config";

/**
 * A API devolve `imgUrl` relativo (ex.: `/api/Funcionario/imagem/7`).
 * Converte para URL absoluta usável pelo `Image` / `expo-image`.
 */
export function resolveAssetUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path) || path.startsWith("data:")) return path;

  const origin = getApiOrigin();
  return path.startsWith("/") ? `${origin}${path}` : `${origin}/${path}`;
}
