import { describe, expect, test } from 'vitest';
import { gerarPergunta, validarResposta } from '@/services/motorPerguntas';

describe('motorPerguntas', () => {
  test('gera subtração sem resultado negativo para faixa inicial no fácil', () => {
    const pergunta = gerarPergunta('subtracao', '5-7', 'facil', 1);
    const [primeiroNumero, segundoNumero] = pergunta.enunciado.match(/\d+/g)?.map(Number) ?? [0, 0];

    expect(primeiroNumero).toBeGreaterThanOrEqual(segundoNumero);
  });

  test('gera divisão com resposta inteira adequada para crianças menores', () => {
    const pergunta = gerarPergunta('divisao', '5-7', 'facil', 1);
    const [dividendo, divisor] = pergunta.enunciado.match(/\d+/g)?.map(Number) ?? [0, 1];
    const respostaCorreta = pergunta.alternativas.find((alternativa) => alternativa.correta);

    expect(dividendo % divisor).toBe(0);
    expect(Number(respostaCorreta?.texto)).toBe(dividendo / divisor);
  });

  test('valida a alternativa correta gerada', () => {
    const pergunta = gerarPergunta('soma', '8-10', 'medio', 2);
    const alternativaCorreta = pergunta.alternativas.find((alternativa) => alternativa.correta);

    expect(alternativaCorreta).toBeDefined();
    expect(validarResposta(pergunta, alternativaCorreta?.id ?? '')).toBe(true);
  });
});
