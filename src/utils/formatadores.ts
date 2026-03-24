import { CodigoModoJogo, FaixaEtaria, NivelDificuldade, TemaVisual } from '@/types/modelos';

const rotulosModo: Record<CodigoModoJogo, string> = {
  soma: 'Soma Divertida',
  subtracao: 'Subtração Esperta',
  multiplicacao: 'Multiplicação Ninja',
  divisao: 'Divisão em Ação',
  comparacao: 'Comparar Números',
  sequencia: 'Sequência Numérica',
  misto: 'Desafio Misto',
};

const rotulosFaixa: Record<FaixaEtaria, string> = {
  '5-7': '5 a 7 anos',
  '8-10': '8 a 10 anos',
  '11-12': '11 a 12 anos',
};

const rotulosDificuldade: Record<NivelDificuldade, string> = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
};

const rotulosTema: Record<TemaVisual, string> = {
  oceano: 'Oceano de Aventuras',
  floresta: 'Floresta dos Números',
  ceu: 'Céu das Estrelas',
};

/**
 * Objetivo: retornar o rótulo amigável de um modo de jogo.
 * Parâmetros: codigo identifica o modo.
 * Retorno: texto pronto para exibição.
 * Regra de negócio: o mapeamento centraliza nomenclaturas da interface.
 */
export const formatarModo = (codigo: CodigoModoJogo): string => rotulosModo[codigo];

/**
 * Objetivo: retornar o rótulo amigável da faixa etária.
 * Parâmetros: faixa identifica o grupo de idade.
 * Retorno: texto pronto para exibição.
 * Regra de negócio: mantém consistência entre telas e relatórios.
 */
export const formatarFaixaEtaria = (faixa: FaixaEtaria): string => rotulosFaixa[faixa];

/**
 * Objetivo: retornar o rótulo amigável da dificuldade.
 * Parâmetros: nivel identifica a dificuldade.
 * Retorno: texto pronto para exibição.
 * Regra de negócio: preserva linguagem simples para crianças e responsáveis.
 */
export const formatarDificuldade = (nivel: NivelDificuldade): string => rotulosDificuldade[nivel];

/**
 * Objetivo: retornar o rótulo amigável do tema.
 * Parâmetros: tema identifica o visual ativo.
 * Retorno: texto pronto para exibição.
 * Regra de negócio: os nomes reforçam o caráter lúdico da aplicação.
 */
export const formatarTema = (tema: TemaVisual): string => rotulosTema[tema];

/**
 * Objetivo: formatar uma duração em segundos para minutos e segundos.
 * Parâmetros: totalSegundos representa a duração original.
 * Retorno: string no formato mm:ss.
 * Regra de negócio: garante dois dígitos para leitura rápida.
 */
export const formatarTempo = (totalSegundos: number): string => {
  const minutos = Math.floor(totalSegundos / 60)
    .toString()
    .padStart(2, '0');
  const segundos = Math.floor(totalSegundos % 60)
    .toString()
    .padStart(2, '0');
  return `${minutos}:${segundos}`;
};

/**
 * Objetivo: transformar uma data ISO em formato legível.
 * Parâmetros: dataIso representa o instante salvo no sistema.
 * Retorno: data curta em português do Brasil.
 * Regra de negócio: o formato favorece uso em ranking e relatórios.
 */
export const formatarData = (dataIso: string): string =>
  new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(dataIso));
