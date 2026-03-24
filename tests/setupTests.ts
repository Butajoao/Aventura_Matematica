import '@testing-library/jest-dom/vitest';
import { configuracaoPadrao } from '@/data/modos';
import { usarLojaAplicacao } from '@/lib/lojaAplicacao';

/**
 * Objetivo: preparar o ambiente comum de testes da aplicação.
 * Parâmetros: nenhum.
 * Retorno: nenhum.
 * Regra de negócio: o armazenamento local é limpo antes de cada cenário para evitar interferência.
 */
beforeEach(() => {
  window.localStorage.clear();
  usarLojaAplicacao.setState({
    inicializado: true,
    erroInicializacao: null,
    jogadores: [],
    jogadorAtivoId: null,
    configuracao: configuracaoPadrao,
    partidas: [],
    ranking: [],
  });
});
