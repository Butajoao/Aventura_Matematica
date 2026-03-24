import { describe, expect, test } from 'vitest';
import { calcularPontuacao } from '@/services/calculadoraPontuacao';

describe('calculadoraPontuacao', () => {
  test('bonifica acerto com rapidez e sequência', () => {
    const pontos = calcularPontuacao({
      dificuldade: 'medio',
      acertou: true,
      sequenciaAtual: 3,
      tempoRestanteSegundos: 12,
      tempoLimiteSegundos: 24,
    });

    expect(pontos).toBeGreaterThan(140);
  });

  test('penaliza erro de forma leve', () => {
    const pontos = calcularPontuacao({
      dificuldade: 'dificil',
      acertou: false,
      sequenciaAtual: 0,
      tempoRestanteSegundos: 0,
      tempoLimiteSegundos: 18,
    });

    expect(pontos).toBe(-15);
  });
});
