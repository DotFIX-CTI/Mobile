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

/** `12/03/2026 14:30` */
export function formatarDataHora(value: ApiDateTime): string {
  const date = parseApiDateTime(value);
  if (!date) return "--/--/---- --:--";
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

/** `14:30` */
export function formatarHora(value: ApiDateTime): string {
  const date = parseApiDateTime(value);
  if (!date) return "--:--";
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** `12/03/2026` */
export function formatarData(value: ApiDateTime): string {
  const date = parseApiDateTime(value);
  if (!date) return "--/--/----";
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

/** Converte `dd/mm/aaaa` + `hh:mm` em uma data válida ou `null`. */
export function parseDataHoraDigitada(data: string, hora: string): Date | null {
  const dataMatch = data.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  const horaMatch = hora.trim().match(/^(\d{2}):(\d{2})$/);
  if (!dataMatch || !horaMatch) return null;

  const [, dia, mes, ano] = dataMatch;
  const [, h, m] = horaMatch;

  const date = new Date(
    Number(ano),
    Number(mes) - 1,
    Number(dia),
    Number(h),
    Number(m),
    0,
    0,
  );

  if (
    date.getFullYear() !== Number(ano) ||
    date.getMonth() !== Number(mes) - 1 ||
    date.getDate() !== Number(dia) ||
    date.getHours() !== Number(h) ||
    date.getMinutes() !== Number(m)
  ) {
    return null;
  }

  return date;
}
