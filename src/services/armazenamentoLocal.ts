import { configuracaoPadrao } from '@/data/modos';
import { EstadoPersistidoAplicacao } from '@/types/modelos';

const chaveArmazenamento = 'aventura-matematica:estado';

const estadoInicial: EstadoPersistidoAplicacao = {
  jogadores: [],
  jogadorAtivoId: null,
  configuracao: configuracaoPadrao,
  partidas: [],
  ranking: [],
};

/**
 * Objetivo: carregar o estado persistido do jogo no armazenamento local.
 * Parâmetros: nenhum.
 * Retorno: estado persistido válido ou estrutura inicial segura.
 * Regra de negócio: qualquer dado inválido é descartado para evitar quebrar a experiência.
 */
export const carregarEstadoPersistido = (): EstadoPersistidoAplicacao => {
  try {
    const valor = window.localStorage.getItem(chaveArmazenamento);

    if (!valor) {
      return estadoInicial;
    }

    const estado = JSON.parse(valor) as EstadoPersistidoAplicacao;

    return {
      jogadores: estado.jogadores ?? [],
      jogadorAtivoId: estado.jogadorAtivoId ?? null,
      configuracao: estado.configuracao ?? configuracaoPadrao,
      partidas: estado.partidas ?? [],
      ranking: estado.ranking ?? [],
    };
  } catch (erro) {
    console.warn('Falha ao carregar estado salvo do jogo.', erro);
    return estadoInicial;
  }
};

/**
 * Objetivo: salvar o estado persistido do jogo no armazenamento local.
 * Parâmetros: estado representa os dados atuais da aplicação.
 * Retorno: nenhum.
 * Regra de negócio: falhas são tratadas silenciosamente com log mínimo para observabilidade.
 */
export const salvarEstadoPersistido = (estado: EstadoPersistidoAplicacao): void => {
  try {
    window.localStorage.setItem(chaveArmazenamento, JSON.stringify(estado));
  } catch (erro) {
    console.warn('Falha ao salvar estado do jogo.', erro);
  }
};

/**
 * Objetivo: limpar todos os dados persistidos do jogo.
 * Parâmetros: nenhum.
 * Retorno: nenhum.
 * Regra de negócio: usado apenas em redefinição consciente do progresso.
 */
export const redefinirEstadoPersistido = (): void => {
  window.localStorage.removeItem(chaveArmazenamento);
};
