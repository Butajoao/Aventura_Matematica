export type FaixaEtaria = '5-7' | '8-10' | '11-12';

export type NivelDificuldade = 'facil' | 'medio' | 'dificil';

export type CodigoModoJogo =
  | 'soma'
  | 'subtracao'
  | 'multiplicacao'
  | 'divisao'
  | 'comparacao'
  | 'sequencia'
  | 'misto';

export type TemaVisual = 'oceano' | 'floresta' | 'ceu';

export type CodigoConquista =
  | 'primeira-vitoria'
  | 'cinco-acertos'
  | 'mestre-soma'
  | 'rei-multiplicacao'
  | 'genio-numeros'
  | 'velocista';

export interface AlternativaResposta {
  id: string;
  texto: string;
  correta: boolean;
}

export interface PerguntaMatematica {
  id: string;
  assinatura: string;
  modo: CodigoModoJogo;
  enunciado: string;
  explicacao: string;
  alternativas: AlternativaResposta[];
  tempoLimiteSegundos: number;
  fase: number;
  nivel: NivelDificuldade;
  respostaCorretaId: string;
}

export interface ModoJogo {
  codigo: CodigoModoJogo;
  titulo: string;
  descricao: string;
  icone: string;
  corDestaque: string;
  habilidades: string[];
}

export interface ConfiguracaoJogo {
  sonsAtivos: boolean;
  animacoesAtivas: boolean;
  temaVisual: TemaVisual;
  volume: number;
}

export interface EstatisticaPorModo {
  partidas: number;
  acertos: number;
  erros: number;
  melhorPontuacao: number;
  tempoTotalSegundos: number;
}

export interface EstatisticaJogador {
  totalPartidas: number;
  totalAcertos: number;
  totalErros: number;
  fasesConcluidas: number;
  tempoJogadoSegundos: number;
  melhorPontuacao: number;
  modoFavorito: CodigoModoJogo | null;
  desempenhoPorModo: Record<CodigoModoJogo, EstatisticaPorModo>;
}

export interface Jogador {
  id: string;
  nome: string;
  faixaEtaria: FaixaEtaria;
  criadoEm: string;
  atualizadoEm: string;
  estatisticas: EstatisticaJogador;
  conquistas: CodigoConquista[];
}

export interface ResultadoResposta {
  acertou: boolean;
  alternativaSelecionadaId: string;
  respostaCorretaId: string;
  mensagem: string;
  explicacao: string;
  pontosGanhos: number;
  bonusRapidez: number;
}

export interface ResumoRodada {
  perguntaId: string;
  acertou: boolean;
  tempoRespostaSegundos: number;
  pontosGanhos: number;
}

export interface Partida {
  id: string;
  jogadorId: string;
  modo: CodigoModoJogo;
  dificuldade: NivelDificuldade;
  faseMaxima: number;
  pontuacao: number;
  acertos: number;
  erros: number;
  tempoTotalSegundos: number;
  sequenciaMaxima: number;
  concluidaComVitoria: boolean;
  criadoEm: string;
  rodadas: ResumoRodada[];
}

export interface RegistroRanking {
  jogadorId: string;
  nomeJogador: string;
  melhorPontuacao: number;
  totalPartidas: number;
  totalAcertos: number;
  modoFavorito: CodigoModoJogo | null;
  atualizadoEm: string;
}

export interface Conquista {
  codigo: CodigoConquista;
  titulo: string;
  descricao: string;
  icone: string;
}

export interface EstadoPersistidoAplicacao {
  jogadores: Jogador[];
  jogadorAtivoId: string | null;
  configuracao: ConfiguracaoJogo;
  partidas: Partida[];
  ranking: RegistroRanking[];
}

export interface ParametrosPontuacao {
  dificuldade: NivelDificuldade;
  acertou: boolean;
  sequenciaAtual: number;
  tempoRestanteSegundos: number;
  tempoLimiteSegundos: number;
}

export interface ResumoDesempenhoResponsavel {
  pontosFortes: string[];
  pontosParaPraticar: string[];
  resumoModos: Array<{
    modo: CodigoModoJogo;
    taxaAcerto: number;
    partidas: number;
  }>;
}
