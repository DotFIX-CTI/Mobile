import { Brand } from "@/constants/theme";
import { parseApiDateTime } from "@/service/dates";
import type { Agendamento } from "@/types/dominio";

export type CategoriaAgenda =
  | "todos"
  | "agendados"
  | "anteriores"
  | "pendentes"
  | "atrasados";

function normalizar(value: string | null | undefined): string {
  return (value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** Traduz o status textual da API para as categorias exibidas na agenda. */
export function classificarAgendamento(
  agendamento: Agendamento,
): Exclude<CategoriaAgenda, "todos"> {
  const status = normalizar(agendamento.statusAgendamento?.nomeStatus);

  if (
    status.includes("conclu") ||
    status.includes("finaliz") ||
    status.includes("cancel")
  ) {
    return "anteriores";
  }

  if (status.includes("atras")) return "atrasados";

  if (
    status.includes("reagend") ||
    status.includes("pendente") ||
    status.includes("aguardando")
  ) {
    return "pendentes";
  }

  const data = parseApiDateTime(agendamento.dataAgendamento);
  if (data && data.getTime() < Date.now()) return "atrasados";

  return "agendados";
}

/** Cor usada em badges conforme a categoria calculada. */
export function corDaCategoria(
  categoria: Exclude<CategoriaAgenda, "todos">,
): string {
  switch (categoria) {
    case "anteriores":
      return Brand.anteriores;
    case "pendentes":
      return Brand.pendentes;
    case "atrasados":
      return Brand.atrasados;
    default:
      return Brand.agendados;
  }
}

export function corDoStatus(nomeStatus: string | null | undefined): string {
  const status = normalizar(nomeStatus);

  if (status.includes("conclu") || status.includes("finaliz")) {
    return Brand.agendados;
  }
  if (status.includes("cancel")) return Brand.atrasados;
  if (status.includes("atras")) return Brand.atrasados;
  if (status.includes("reagend") || status.includes("aguardando")) {
    return Brand.pendentes;
  }
  if (status.includes("pendente")) return Brand.pendentes;

  return Brand.azulPrincipal;
}
