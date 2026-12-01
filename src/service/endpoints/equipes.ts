import { http } from "@/service/http";
import { toFormData } from "@/service/form-data";
import type {
  AtualizarEquipeRequest,
  CriarEquipeRequest,
  Equipe,
} from "@/types/dominio";

export async function listarEquipes(signal?: AbortSignal): Promise<Equipe[]> {
  const { data } = await http.get<Equipe[]>("Equipe", { signal });
  return data;
}

export async function obterEquipe(id: number, signal?: AbortSignal): Promise<Equipe> {
  const { data } = await http.get<Equipe>(`Equipe/${id}`, { signal });
  return data;
}

export async function criarEquipe(payload: CriarEquipeRequest): Promise<Equipe> {
  const { data } = await http.post<Equipe>("Equipe", toFormData(payload));
  return data;
}

export async function atualizarEquipe(
  id: number,
  payload: AtualizarEquipeRequest,
): Promise<Equipe> {
  const { data } = await http.put<Equipe>(`Equipe/${id}`, toFormData(payload));
  return data;
}

export async function removerEquipe(id: number): Promise<void> {
  await http.delete(`Equipe/${id}`);
}
