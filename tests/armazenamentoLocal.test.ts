import { describe, expect, test } from 'vitest';
import { carregarEstadoPersistido, redefinirEstadoPersistido, salvarEstadoPersistido } from '@/services/armazenamentoLocal';

describe('armazenamentoLocal', () => {
  test('salva e carrega o estado persistido', () => {
    const estado = {
      jogadores: [],
      jogadorAtivoId: null,
      configuracao: {
        sonsAtivos: true,
        animacoesAtivas: true,
        temaVisual: 'oceano' as const,
        volume: 60,
      },
      partidas: [],
      ranking: [],
    };

    salvarEstadoPersistido(estado);

    expect(carregarEstadoPersistido()).toEqual(estado);
  });

  test('redefine o estado persistido com segurança', () => {
    salvarEstadoPersistido({
      jogadores: [],
      jogadorAtivoId: null,
      configuracao: {
        sonsAtivos: false,
        animacoesAtivas: false,
        temaVisual: 'ceu',
        volume: 20,
      },
      partidas: [],
      ranking: [],
    });

    redefinirEstadoPersistido();

    expect(carregarEstadoPersistido().jogadores).toEqual([]);
  });
});
