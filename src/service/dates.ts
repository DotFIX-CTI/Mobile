import type { ApiDateTime } from "@/types/dominio";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

/** Interpreta `yyyy-MM-ddTHH:mm:ss` (sem timezone) como hora local do aparelho. */
export function parseApiDateTime(value: ApiDateTime): Date | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Serializa uma data no formato aceito pela API (`yyyy-MM-ddTHH:mm:ss`, local). */
export function formatApiDateTime(date: Date): ApiDateTime {
  return [
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`,
  ].join("T");
}
