import { useMemo } from 'react';
import { usarLojaAplicacao } from '@/lib/lojaAplicacao';

/**
 * Objetivo: expor dados derivados frequentes da aplicação.
 * Parâmetros: nenhum.
 * Retorno: jogador ativo, partidas do jogador e estado de inicialização.
 * Regra de negócio: as derivações ficam centralizadas para simplificar páginas.
 */
export const useDadosAplicacao = () => {
  const jogadores = usarLojaAplicacao((estado) => estado.jogadores);
  const jogadorAtivoId = usarLojaAplicacao((estado) => estado.jogadorAtivoId);
  const partidas = usarLojaAplicacao((estado) => estado.partidas);
  const inicializado = usarLojaAplicacao((estado) => estado.inicializado);
  const erroInicializacao = usarLojaAplicacao((estado) => estado.erroInicializacao);

  const jogadorAtivo = useMemo(
    () => jogadores.find((jogador) => jogador.id === jogadorAtivoId) ?? null,
    [jogadorAtivoId, jogadores],
  );

  const partidasJogadorAtivo = useMemo(
    () => partidas.filter((partida) => partida.jogadorId === jogadorAtivoId),
    [jogadorAtivoId, partidas],
  );

  return {
    inicializado,
    erroInicializacao,
    jogadorAtivo,
    partidasJogadorAtivo,
    jogadores,
  };
};
