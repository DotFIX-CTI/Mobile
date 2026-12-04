export interface agendamento{
    agendamentoID: number;
    nomeCliente: string;
    emailCliente: string;
    telefoneCliente: string;
    nomeServico: string;
    descricao: string;
    cep: string;
    logradouro: string;
    bairro: string;
    cidade: string;
    estado: string;
    complemento: string;
    numero: string;
    equipe: Equipe;
    dataAgendamento: Date; 
    statusAgendamento: StatusAgendamento;
}

export interface StatusAgendamento{
    statusID: number;
    nomeStatus: string;
}

export interface Equipe {
  equipeID: number;
  nomeEquipe: string;
}