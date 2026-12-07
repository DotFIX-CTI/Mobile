/** Distância em km entre duas coordenadas (fórmula de Haversine). */
export function distanciaKm(
  latitudeA: number,
  longitudeA: number,
  latitudeB: number,
  longitudeB: number,
): number {
  const R = 6371;
  const dLat = ((latitudeB - latitudeA) * Math.PI) / 180;
  const dLon = ((longitudeB - longitudeA) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((latitudeA * Math.PI) / 180) *
      Math.cos((latitudeB * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/** Formata a distância para exibição (`12,4 km`). */
export function formatarDistancia(distancia: number | null): string {
  if (distancia === null || !Number.isFinite(distancia)) return "-- km";
  return `${distancia.toFixed(1).replace(".", ",")} km`;
}
