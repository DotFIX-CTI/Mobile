/**
 * DTOs espelhando os contratos de `DotFixAPI/DTOs`.
 * A API serializa em camelCase (policy padrão do ASP.NET Core); sufixos `ID`
 * permanecem maiúsculos (ex.: `funcionarioID`).
 */

/** `yyyy-MM-ddTHH:mm:ss`, sem timezone — hora local do servidor. */
export type ApiDateTime = string;

/** Arquivo enviado em endpoints multipart (`multipart/form-data`). */
export interface ApiImagem {
  uri: string;
  name: string;
  type: string;
}

export interface TipoFuncionario {
  tipoFuncionarioID: number;
  nomeTipo: string;
}

export interface EquipeResumo {
  equipeID: number;
  nomeEquipe: string;
}

export interface StatusEquipe {
  statusEquipeID: number;
  nomeStatus: string | null;
}

export interface StatusAgendamento {
  statusAgendamentoID: number;
  nomeStatus: string;
}

export interface FuncionarioResumo {
  funcionarioID: number;
  nome: string;
  email: string;
  imgUrl: string | null;
  tipoFuncionario: TipoFuncionario | null;
}

export interface Funcionario {
  funcionarioID: number;
  nome: string;
  email: string;
  imgUrl: string | null;
  equipeID: number | null;
  equipe: EquipeResumo | null;
  tipoFuncionario: TipoFuncionario | null;
}

export interface Equipe {
  equipeID: number;
  nomeEquipe: string;
  imgUrl: string | null;
  enderecoAtual: string | null;
  statusEquipe: StatusEquipe | null;
  funcionarios: FuncionarioResumo[];
}

export interface SedeDaEmpresa {
  sedeDaEmpresaID: number;
  cep: string;
  numero: string;
  logradouro: string;
  bairro: string;
  cidade: string;
  estado: string;
  latitude: number;
  longitude: number;
}

export interface Agendamento {
  agendamentoID: number;
  nomeCliente: string;
  emailCliente: string;
  telefoneCliente: string;
  nomeServico: string;
  descricao: string | null;
  cep: string;
  logradouro: string;
  bairro: string;
  cidade: string;
  estado: string;
  complemento: string | null;
  numero: string | null;
  dataAgendamento: ApiDateTime;
  /** Coordenadas chegam como string neste DTO (diferente de `SedeDaEmpresa`). */
  latitude: string;
  longitude: string;
  justificativaReagendamento: string | null;
  equipe: EquipeResumo | null;
  statusAgendamento: StatusAgendamento | null;
}

export interface TokenResponse {
  token: string;
  usuario: Funcionario | null;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface CriarFuncionarioRequest {
  nome: string;
  email: string;
  senha: string;
  equipeID: number | null;
  tipoFuncionarioID: number | null;
  img?: ApiImagem | null;
}

export interface AtualizarFuncionarioRequest {
  nome: string;
  email: string;
  equipeID: number | null;
  tipoFuncionarioID: number | null;
  img?: ApiImagem | null;
  removerImagem: boolean;
}

export interface AtualizarSenhaRequest {
  senha: string;
}

export interface CriarEquipeRequest {
  nomeEquipe: string;
  statusEquipeID: number;
  funcionariosIds: number[];
  img?: ApiImagem | null;
}

export interface AtualizarEquipeRequest {
  nomeEquipe: string;
  statusEquipeID: number;
  funcionariosIds: number[] | null;
  img?: ApiImagem | null;
  removerImagem: boolean;
}

export interface CriarAgendamentoRequest {
  nomeCliente: string;
  emailCliente: string | null;
  telefoneCliente: string | null;
  nomeServico: string;
  descricao: string | null;
  cep: string;
  logradouro: string;
  bairro: string;
  cidade: string;
  estado: string;
  complemento: string | null;
  numero: string | null;
  equipeID: number;
  dataAgendamento: ApiDateTime;
}

export interface AtualizarAgendamentoRequest {
  nomeCliente: string;
  emailCliente: string;
  telefoneCliente: string;
  nomeServico: string;
  descricao: string | null;
  cep: string;
  logradouro: string;
  bairro: string;
  cidade: string;
  estado: string;
  complemento: string | null;
  numero: string | null;
  dataAgendamento: ApiDateTime;
  equipeID: number;
  statusAgendamentoID: number;
}

export interface SolicitarReagendamentoRequest {
  justificativa: string;
}

export interface ConfirmarReagendamentoRequest {
  equipeID: number;
  novaDataAgendamento: ApiDateTime;
}

export interface SugestaoRequest {
  cep: string;
  logradouro: string;
  bairro: string;
  cidade: string;
  estado: string;
  numero: string | null;
}

export interface CardSugestao {
  equipeID: number;
  nomeEquipe: string;
  dataHoraSugerida: ApiDateTime;
  distanciaKm: number;
  motivoProximidade: string;
}

export interface SugestaoResponse {
  latitudeDestino: number;
  longitudeDestino: number;
  sugestoes: CardSugestao[];
}

export interface ConsultaCepResponse {
  logradouro: string;
  bairro: string;
  cidade: string;
  estado: string;
  latitude: number;
  longitude: number;
}

export interface Notificacao{
  notificacaoID: number
  // [DADOS DE TESTE] Título opcional usado pelas notificações mock.
  // O `CardNotificacao` já aceita esse campo; sem ele, usa o padrão do card.
  
  // [INTEGRAÇÃO] Agendamento que a notificação representa.
  // É o ID usado para abrir a tela src/app/(tabs)/agenda/[id].tsx.
  agendamentoID?: number;
  dataCriado: string;
}