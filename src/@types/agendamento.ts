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
    equipeID: number;
    dataAgendamento: Date; 
    statusAgendamento: statusAgendamento;
}

export interface statusAgendamento{
    statusID: number;
    nomeStatus: string;
}