import { ParametrosPontuacao } from '@/types/modelos';

const basePorDificuldade = {
  facil: 100,
  medio: 140,
  dificil: 180,
} as const;

/**
 * Objetivo: calcular a pontuação de uma resposta com base em acerto, rapidez e sequência.
 * Parâmetros: parametros reúne dificuldade, acerto e dados de tempo da jogada.
 * Retorno: quantidade inteira de pontos ganhos ou perdidos levemente.
 * Regra de negócio: erros têm penalidade baixa para não gerar frustração excessiva.
 */
export const calcularPontuacao = (parametros: ParametrosPontuacao): number => {
  if (!parametros.acertou) {
    return -15;
  }

  const base = basePorDificuldade[parametros.dificuldade];
  const bonusSequencia = Math.min(parametros.sequenciaAtual * 8, 48);
  const percentualRapidez = parametros.tempoLimiteSegundos
    ? parametros.tempoRestanteSegundos / parametros.tempoLimiteSegundos
    : 0;
  const bonusRapidez = Math.round(Math.max(percentualRapidez, 0) * 35);

  return base + bonusSequencia + bonusRapidez;
};

/**
 * Objetivo: calcular o bônus de rapidez para exibição educativa.
 * Parâmetros: tempoRestanteSegundos e tempoLimiteSegundos representam o tempo da jogada.
 * Retorno: valor inteiro do bônus visualizado em feedbacks.
 * Regra de negócio: o cálculo segue a mesma proporção usada na pontuação.
 */
export const calcularBonusRapidez = (
  tempoRestanteSegundos: number,
  tempoLimiteSegundos: number,
): number => Math.round(Math.max(tempoRestanteSegundos / tempoLimiteSegundos, 0) * 35);
