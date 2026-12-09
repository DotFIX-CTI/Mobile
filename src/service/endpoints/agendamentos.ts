import { http } from "@/service/http";
import type {
  Agendamento,
  AtualizarAgendamentoRequest,
  ConfirmarReagendamentoRequest,
  ConsultaCepResponse,
  CriarAgendamentoRequest,
  Funcionario,
  SolicitarReagendamentoRequest,
  SugestaoRequest,
  SugestaoResponse,
} from "@/types/dominio";

export async function listarAgendamentos(signal?: AbortSignal): Promise<Agendamento[]> {
  const { data } = await http.get<Agendamento[]>("Agendamento", { signal });
  return data;
}

export async function listarAgendamentosPorEquipe(
  equipeId: number,
  signal?: AbortSignal,
): Promise<Agendamento[]> {
  const { data } = await http.get<Agendamento[]>(`Agendamento/equipe/${equipeId}`, {
    signal,
  });
  return data;
}

export async function listarAgendamentosPorFuncionario(
  funcionarioId: number,
  signal?: AbortSignal,
): Promise<Agendamento[]> {
  const { data } = await http.get<Agendamento[]>(
    `Agendamento/funcionario/${funcionarioId}`,
    { signal },
  );
  return data;
}

/**
 * Lista os agendamentos visíveis para o usuário logado:
 * equipe do funcionário, todos (perfis de gestão) ou apenas os do próprio funcionário.
 */
export async function listarAgendamentosDoUsuario(
  usuario: Funcionario,
  signal?: AbortSignal,
): Promise<Agendamento[]> {
  // A equipe do usuário é a fonte da verdade: um usuário de equipe nunca
  // deve receber agendamentos de outras equipes.
  const equipeID = usuario.equipeID ?? usuario.equipe?.equipeID ?? null;

  if (equipeID != null) {
    return listarAgendamentosPorEquipe(equipeID, signal);
  }

  const tipo = usuario.tipoFuncionario?.nomeTipo?.toLowerCase() ?? "";
  if (
    tipo.includes("admin") ||
    tipo.includes("colaborador") ||
    tipo.includes("gestor")
  ) {
    return listarAgendamentos(signal);
  }

  return listarAgendamentosPorFuncionario(usuario.funcionarioID, signal);
}

export async function listarReagendamentosPendentes(
  signal?: AbortSignal,
): Promise<Agendamento[]> {
  const { data } = await http.get<Agendamento[]>("Agendamento/reagendamentos-pendentes", {
    signal,
  });
  return data;
}

export async function obterAgendamento(
  id: number,
  signal?: AbortSignal,
): Promise<Agendamento> {
  const { data } = await http.get<Agendamento>(`Agendamento/${id}`, { signal });
  return data;
}

export async function criarAgendamento(
  payload: CriarAgendamentoRequest,
): Promise<Agendamento> {
  const { data } = await http.post<Agendamento>("Agendamento", payload);
  return data;
}

export async function atualizarAgendamento(
  id: number,
  payload: AtualizarAgendamentoRequest,
): Promise<Agendamento> {
  const { data } = await http.put<Agendamento>(`Agendamento/${id}`, payload);
  return data;
}

export async function removerAgendamento(id: number): Promise<void> {
  await http.delete(`Agendamento/${id}`);
}

export async function solicitarReagendamento(
  id: number,
  payload: SolicitarReagendamentoRequest,
): Promise<Agendamento> {
  const { data } = await http.patch<Agendamento>(
    `Agendamento/${id}/solicitar-reagendamento`,
    payload,
  );
  return data;
}

export async function confirmarReagendamento(
  id: number,
  payload: ConfirmarReagendamentoRequest,
): Promise<Agendamento> {
  const { data } = await http.patch<Agendamento>(
    `Agendamento/${id}/confirmar-reagendamento`,
    payload,
  );
  return data;
}

export async function consultarCep(
  cep: string,
  numero?: string | null,
  signal?: AbortSignal,
): Promise<ConsultaCepResponse> {
  const { data } = await http.get<ConsultaCepResponse>(
    `Agendamento/consultar-cep/${encodeURIComponent(cep)}`,
    { params: numero ? { numero } : undefined, signal },
  );
  return data;
}

export async function sugerirEquipes(payload: SugestaoRequest): Promise<SugestaoResponse> {
  const { data } = await http.post<SugestaoResponse>("Agendamento/sugerir", payload);
  return data;
}
