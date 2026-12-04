import { agendamento } from "@/@types/agendamento";
import { api } from "./api";

export const agendamentoService = {
async listar(): Promise<agendamento[]> {
        //requisicao:
        //Obs. se estamos trabalhando com lista não esqueça do [] array
        const resposta = await api.get<agendamento[]>("agendamento");

        return resposta.data;
    },

  async solicitarReagendamento(
    agendamentoID: number,
    justificativa: string,
  ): Promise<void> {
    await api.patch(`agendamento/${agendamentoID}/solicitar-reagendamento`, {
      justificativa,
    });
  },

}