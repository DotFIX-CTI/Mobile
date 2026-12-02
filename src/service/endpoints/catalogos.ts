import { http } from "@/service/http";
import type {
  SedeDaEmpresa,
  StatusAgendamento,
  StatusEquipe,
  TipoFuncionario,
} from "@/types/dominio";

export async function listarSedes(signal?: AbortSignal): Promise<SedeDaEmpresa[]> {
  const { data } = await http.get<SedeDaEmpresa[]>("SedeDaEmpresa", { signal });
  return data;
}

export async function listarStatusAgendamento(
  signal?: AbortSignal,
): Promise<StatusAgendamento[]> {
  const { data } = await http.get<StatusAgendamento[]>("StatusAgendamento", { signal });
  return data;
}

export async function listarStatusEquipe(signal?: AbortSignal): Promise<StatusEquipe[]> {
  const { data } = await http.get<StatusEquipe[]>("StatusEquipe", { signal });
  return data;
}

export async function listarTiposFuncionario(
  signal?: AbortSignal,
): Promise<TipoFuncionario[]> {
  const { data } = await http.get<TipoFuncionario[]>("TipoFuncionario", { signal });
  return data;
}
