import { http } from "@/service/http";
import { toFormData } from "@/service/form-data";
import type {
  AtualizarFuncionarioRequest,
  AtualizarSenhaRequest,
  CriarFuncionarioRequest,
  Funcionario,
} from "@/types/dominio";

export async function listarFuncionarios(signal?: AbortSignal): Promise<Funcionario[]> {
  const { data } = await http.get<Funcionario[]>("Funcionario", { signal });
  return data;
}

export async function obterFuncionario(
  id: number,
  signal?: AbortSignal,
): Promise<Funcionario> {
  const { data } = await http.get<Funcionario>(`Funcionario/${id}`, { signal });
  return data;
}

export async function criarFuncionario(payload: CriarFuncionarioRequest): Promise<Funcionario> {
  const { data } = await http.post<Funcionario>("Funcionario", toFormData(payload));
  return data;
}

export async function atualizarFuncionario(
  id: number,
  payload: AtualizarFuncionarioRequest,
): Promise<Funcionario> {
  const { data } = await http.put<Funcionario>(`Funcionario/${id}`, toFormData(payload));
  return data;
}

export async function atualizarSenha(
  id: number,
  payload: AtualizarSenhaRequest,
): Promise<void> {
  await http.patch(`Funcionario/senha/${id}`, payload);
}

export async function removerFuncionario(id: number): Promise<void> {
  await http.delete(`Funcionario/${id}`);
}
