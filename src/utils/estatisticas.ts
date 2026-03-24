import {
  CodigoModoJogo,
  EstatisticaJogador,
  EstatisticaPorModo,
  Partida,
  ResumoDesempenhoResponsavel,
} from '@/types/modelos';
import { formatarModo } from '@/utils/formatadores';

const modos: CodigoModoJogo[] = [
  'soma',
  'subtracao',
  'multiplicacao',
  'divisao',
  'comparacao',
  'sequencia',
  'misto',
];

/**
 * Objetivo: criar o objeto base de estatísticas por modo.
 * Parâmetros: nenhum.
 * Retorno: mapa inicializado para todos os modos disponíveis.
 * Regra de negócio: toda nova conta de jogador começa com valores zerados.
 */
export const criarEstatisticasPorModoVazias = (): Record<CodigoModoJogo, EstatisticaPorModo> => ({
  soma: { partidas: 0, acertos: 0, erros: 0, melhorPontuacao: 0, tempoTotalSegundos: 0 },
  subtracao: { partidas: 0, acertos: 0, erros: 0, melhorPontuacao: 0, tempoTotalSegundos: 0 },
  multiplicacao: { partidas: 0, acertos: 0, erros: 0, melhorPontuacao: 0, tempoTotalSegundos: 0 },
  divisao: { partidas: 0, acertos: 0, erros: 0, melhorPontuacao: 0, tempoTotalSegundos: 0 },
  comparacao: { partidas: 0, acertos: 0, erros: 0, melhorPontuacao: 0, tempoTotalSegundos: 0 },
  sequencia: { partidas: 0, acertos: 0, erros: 0, melhorPontuacao: 0, tempoTotalSegundos: 0 },
  misto: { partidas: 0, acertos: 0, erros: 0, melhorPontuacao: 0, tempoTotalSegundos: 0 },
});

/**
 * Objetivo: criar o objeto base de estatísticas gerais.
 * Parâmetros: nenhum.
 * Retorno: estatísticas zeradas para um novo jogador.
 * Regra de negócio: o modo favorito começa nulo até existirem partidas.
 */
export const criarEstatisticasIniciais = (): EstatisticaJogador => ({
  totalPartidas: 0,
  totalAcertos: 0,
  totalErros: 0,
  fasesConcluidas: 0,
  tempoJogadoSegundos: 0,
  melhorPontuacao: 0,
  modoFavorito: null,
  desempenhoPorModo: criarEstatisticasPorModoVazias(),
});

/**
 * Objetivo: calcular a precisão percentual a partir de acertos e erros.
 * Parâmetros: totalAcertos e totalErros representam os eventos respondidos.
 * Retorno: percentual inteiro entre 0 e 100.
 * Regra de negócio: sem respostas, o percentual retorna zero.
 */
export const calcularPrecisaoPercentual = (totalAcertos: number, totalErros: number): number => {
  const total = totalAcertos + totalErros;

  if (total === 0) {
    return 0;
  }

  return Math.round((totalAcertos / total) * 100);
};

/**
 * Objetivo: identificar o modo favorito com base na maior quantidade de partidas.
 * Parâmetros: desempenhoPorModo contém os registros agregados do jogador.
 * Retorno: código do modo favorito ou nulo quando não houver partidas.
 * Regra de negócio: em caso de empate, o primeiro modo da ordem fixa é retornado.
 */
export const descobrirModoFavorito = (
  desempenhoPorModo: Record<CodigoModoJogo, EstatisticaPorModo>,
): CodigoModoJogo | null => {
  let favorito: CodigoModoJogo | null = null;
  let maiorQuantidade = 0;

  modos.forEach((modo) => {
    if (desempenhoPorModo[modo].partidas > maiorQuantidade) {
      favorito = modo;
      maiorQuantidade = desempenhoPorModo[modo].partidas;
    }
  });

  return favorito;
};

/**
 * Objetivo: consolidar estatísticas pedagógicas para responsáveis e professores.
 * Parâmetros: estatisticas resume o histórico do jogador.
 * Retorno: análise com pontos fortes, pontos para praticar e taxa por modo.
 * Regra de negócio: o resumo considera acurácia e frequência de uso.
 */
export const gerarResumoResponsavel = (
  estatisticas: EstatisticaJogador,
): ResumoDesempenhoResponsavel => {
  const resumoModos = modos.map((modo) => {
    const dados = estatisticas.desempenhoPorModo[modo];
    const taxaAcerto = calcularPrecisaoPercentual(dados.acertos, dados.erros);

    return {
      modo,
      taxaAcerto,
      partidas: dados.partidas,
    };
  });

  const pontosFortes = resumoModos
    .filter((item) => item.partidas > 0 && item.taxaAcerto >= 80)
    .sort((atual, proximo) => proximo.taxaAcerto - atual.taxaAcerto)
    .slice(0, 3)
    .map((item) => `Bom desempenho em ${formatarModo(item.modo)}.`);

  const pontosParaPraticar = resumoModos
    .filter((item) => item.partidas > 0 && item.taxaAcerto < 70)
    .sort((atual, proximo) => atual.taxaAcerto - proximo.taxaAcerto)
    .slice(0, 3)
    .map((item) => `Vale praticar mais ${formatarModo(item.modo)}.`);

  return {
    pontosFortes: pontosFortes.length > 0 ? pontosFortes : ['Ainda estamos descobrindo os pontos fortes.'],
    pontosParaPraticar:
      pontosParaPraticar.length > 0
        ? pontosParaPraticar
        : ['O desempenho está equilibrado. Continue praticando para manter o ritmo.'],
    resumoModos,
  };
};

/**
 * Objetivo: agrupar partidas por modo para apoiar relatórios rápidos.
 * Parâmetros: partidas representa a lista histórica de um jogador.
 * Retorno: quantidade de partidas por modo.
 * Regra de negócio: apenas dados reais das partidas finalizadas são contabilizados.
 */
export const contarPartidasPorModo = (partidas: Partida[]): Record<CodigoModoJogo, number> =>
  partidas.reduce(
    (acumulador, partida) => ({
      ...acumulador,
      [partida.modo]: (acumulador[partida.modo] ?? 0) + 1,
    }),
    {
      soma: 0,
      subtracao: 0,
      multiplicacao: 0,
      divisao: 0,
      comparacao: 0,
      sequencia: 0,
      misto: 0,
    } as Record<CodigoModoJogo, number>,
  );
