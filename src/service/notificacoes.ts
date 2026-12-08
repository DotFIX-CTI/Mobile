import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  classificarAgendamento,
  isAgendamentoCancelado,
} from "@/service/agenda-status";
import { parseApiDateTime } from "@/service/dates";
import type { Agendamento, Funcionario, Notificacao } from "@/types/dominio";

const STORAGE_KEY = "dotfix.notificacoes";

/** Limite de cards guardados para o storage não crescer sem controle. */
const MAX_NOTIFICACOES = 100;

interface EstadoNotificacoes {
  usuarioID: number;
  /** Agendamentos já vistos; evita criar o mesmo card duas vezes. */
  conhecidos: number[];
  /** Cards ainda não lidos, do mais novo para o mais antigo. */
  notificacoes: Notificacao[];
}

function estadoVazio(usuarioID: number): EstadoNotificacoes {
  return { usuarioID, conhecidos: [], notificacoes: [] };
}

function dataDe(iso: string): number {
  return parseApiDateTime(iso)?.getTime() ?? 0;
}

function tituloDaNotificacao(agendamento: Agendamento): string {
  switch (classificarAgendamento(agendamento)) {
    case "anteriores":
      return "Agendamento concluído";
    case "pendentes":
      return "Agendamento pendente";
    case "atrasados":
      return "Agendamento atrasado";
    default:
      return "Novo agendamento";
  }
}

function paraNotificacao(agendamento: Agendamento): Notificacao {
  return {
    notificacaoID: agendamento.agendamentoID,
    agendamentoID: agendamento.agendamentoID,
    dataCriado: agendamento.dataAgendamento,
    titulo: tituloDaNotificacao(agendamento),
    mensagem: `${agendamento.nomeServico} • ${agendamento.nomeCliente}`,
  };
}

function isNotificacaoPendente(agendamento: Agendamento): boolean {
  return classificarAgendamento(agendamento) === "pendentes";
}

async function lerEstado(usuarioID: number): Promise<EstadoNotificacoes> {
  try {
    const bruto = await AsyncStorage.getItem(STORAGE_KEY);
    if (!bruto) return estadoVazio(usuarioID);

    const estado = JSON.parse(bruto) as Partial<EstadoNotificacoes> | null;

    // Outro usuário no mesmo aparelho começa com a tela limpa.
    if (!estado || estado.usuarioID !== usuarioID) {
      return estadoVazio(usuarioID);
    }

    return {
      usuarioID,
      conhecidos: Array.isArray(estado.conhecidos)
        ? estado.conhecidos.filter((id): id is number => typeof id === "number")
        : [],
      notificacoes: Array.isArray(estado.notificacoes)
        ? estado.notificacoes.filter(
            (item): item is Notificacao =>
              item != null &&
              typeof item === "object" &&
              typeof item.notificacaoID === "number" &&
              typeof item.dataCriado === "string",
          )
        : [],
    };
  } catch {
    return estadoVazio(usuarioID);
  }
}

async function gravarEstado(estado: EstadoNotificacoes): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  } catch (error) {
    if (__DEV__) {
      console.warn("Não foi possível salvar as notificações:", error);
    }
  }
}

// Serializa leituras/gravações para Agenda e TelaNotificacao não duplicarem cards.
let fila: Promise<unknown> = Promise.resolve();

function emFila<T>(tarefa: () => Promise<T>): Promise<T> {
  const proxima = fila.then(tarefa, tarefa);
  fila = proxima.catch(() => undefined);
  return proxima;
}

/** Cards ainda não lidos do usuário logado. */
export function listarNotificacoes(
  usuario: Funcionario,
): Promise<Notificacao[]> {
  return emFila(async () => {
    const estado = await lerEstado(usuario.funcionarioID);
    return estado.notificacoes;
  });
}

/**
 * Compara a agenda atual com a última sincronização e cria um card para cada
 * agendamento novo — ou seja, para cada agendamento que o web cadastrou depois
 * da última vez que o app viu a agenda.
 */
export function sincronizarNotificacoes(
  usuario: Funcionario,
  agendamentos: Agendamento[],
): Promise<Notificacao[]> {
  return emFila(async () => {
    const estado = await lerEstado(usuario.funcionarioID);
    const conhecidos = new Set(estado.conhecidos);
    // Primeira carga não tem referência: mostra os agendamentos atuais.
    const primeiraSincronizacao = estado.conhecidos.length === 0;

    const ativos = agendamentos.filter(
      (agendamento) => !isAgendamentoCancelado(agendamento),
    );
    const ativosPorID = new Map(
      ativos.map((agendamento) => [agendamento.agendamentoID, agendamento]),
    );

    // Mantém apenas notificações de agendamentos ativos e pendentes.
    const mantidas = estado.notificacoes.filter((notificacao) => {
      if (notificacao.agendamentoID == null) return false;
      const agendamento = ativosPorID.get(notificacao.agendamentoID);
      return !!agendamento && isNotificacaoPendente(agendamento);
    });

    const jaNotificados = new Set(
      mantidas.map((notificacao) => notificacao.notificacaoID),
    );
    const novas: Notificacao[] = [];

    for (const agendamento of ativos) {
      const jaConhecido = conhecidos.has(agendamento.agendamentoID);
      conhecidos.add(agendamento.agendamentoID);

      if ((primeiraSincronizacao || !jaConhecido) && isNotificacaoPendente(agendamento)) {
        if (!jaNotificados.has(agendamento.agendamentoID)) {
          novas.push(paraNotificacao(agendamento));
        }
      }
    }

    const notificacoes = [...novas, ...mantidas]
      .sort((a, b) => dataDe(b.dataCriado) - dataDe(a.dataCriado))
      .slice(0, MAX_NOTIFICACOES);

    await gravarEstado({
      usuarioID: usuario.funcionarioID,
      conhecidos: [...conhecidos],
      notificacoes,
    });

    return notificacoes;
  });
}

/** Marca o card como lido (some da tela e não volta nas próximas cargas). */
export function marcarNotificacaoLida(
  usuario: Funcionario,
  notificacaoID: number,
): Promise<Notificacao[]> {
  return emFila(async () => {
    const estado = await lerEstado(usuario.funcionarioID);
    const notificacoes = estado.notificacoes.filter(
      (notificacao) => notificacao.notificacaoID !== notificacaoID,
    );

    await gravarEstado({ ...estado, notificacoes });
    return notificacoes;
  });
}

/** Marca todos os cards como lidos, mantendo o histórico de agendamentos conhecidos. */
export function limparNotificacoesDoUsuario(
  usuario: Funcionario,
): Promise<void> {
  return emFila(async () => {
    const estado = await lerEstado(usuario.funcionarioID);

    await gravarEstado({ ...estado, notificacoes: [] });
  });
}

/** Apaga os cards (usado ao sair da conta). */
export function limparNotificacoes(): Promise<void> {
  return emFila(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch {
      // Falha de storage não deve impedir o logout.
    }
  });
}
