import { create } from 'zustand';
import { configuracaoPadrao, conquistasDisponiveis } from '@/data/modos';
import { carregarEstadoPersistido, redefinirEstadoPersistido, salvarEstadoPersistido } from '@/services/armazenamentoLocal';
import { criarEstatisticasIniciais, descobrirModoFavorito } from '@/utils/estatisticas';
import { gerarId } from '@/utils/aleatorio';
import {
  CodigoConquista,
  ConfiguracaoJogo,
  FaixaEtaria,
  Jogador,
  Partida,
  RegistroRanking,
} from '@/types/modelos';

interface EstadoAplicacao {
  inicializado: boolean;
  erroInicializacao: string | null;
  jogadores: Jogador[];
  jogadorAtivoId: string | null;
  configuracao: ConfiguracaoJogo;
  partidas: Partida[];
  ranking: RegistroRanking[];
  inicializar: () => void;
  cadastrarJogador: (nome: string, faixaEtaria: FaixaEtaria) => string;
  trocarJogadorAtivo: (jogadorId: string) => void;
  atualizarConfiguracao: (parcial: Partial<ConfiguracaoJogo>) => void;
  registrarPartida: (partida: Partida) => CodigoConquista[];
  redefinirProgresso: () => void;
}

/**
 * Objetivo: persistir o estado principal sempre que ocorrer alteração relevante.
 * Parâmetros: estado contém os dados principais da aplicação.
 * Retorno: nenhum.
 * Regra de negócio: apenas o subconjunto persistido é salvo no armazenamento local.
 */
const persistirEstado = (estado: Pick<EstadoAplicacao, 'jogadores' | 'jogadorAtivoId' | 'configuracao' | 'partidas' | 'ranking'>): void => {
  salvarEstadoPersistido({
    jogadores: estado.jogadores,
    jogadorAtivoId: estado.jogadorAtivoId,
    configuracao: estado.configuracao,
    partidas: estado.partidas,
    ranking: estado.ranking,
  });
};

/**
 * Objetivo: identificar novas conquistas desbloqueadas em uma partida.
 * Parâmetros: jogadorAtual representa o jogador agregado e partida o resultado recente.
 * Retorno: lista de códigos de conquistas desbloqueadas agora.
 * Regra de negócio: uma conquista só é adicionada quando ainda não existir no perfil.
 */
const calcularNovasConquistas = (jogadorAtual: Jogador, partida: Partida): CodigoConquista[] => {
  const desbloqueadas: CodigoConquista[] = [];

  const registrarSeNova = (codigo: CodigoConquista, condicao: boolean): void => {
    if (condicao && !jogadorAtual.conquistas.includes(codigo)) {
      desbloqueadas.push(codigo);
    }
  };

  registrarSeNova('primeira-vitoria', partida.concluidaComVitoria);
  registrarSeNova('cinco-acertos', partida.sequenciaMaxima >= 5);
  registrarSeNova('mestre-soma', partida.modo === 'soma' && partida.pontuacao >= 700);
  registrarSeNova('rei-multiplicacao', partida.modo === 'multiplicacao' && partida.pontuacao >= 700);
  registrarSeNova('genio-numeros', partida.concluidaComVitoria && partida.acertos >= 8 && partida.erros <= 1);
  registrarSeNova('velocista', partida.concluidaComVitoria && partida.tempoTotalSegundos <= 80);

  return desbloqueadas.filter((codigo) => conquistasDisponiveis.some((conquista) => conquista.codigo === codigo));
};

/**
 * Objetivo: atualizar o ranking local a partir do estado mais recente dos jogadores.
 * Parâmetros: jogadores representa a lista consolidada de perfis.
 * Retorno: registros de ranking ordenados pela melhor pontuação.
 * Regra de negócio: o ranking é derivado de dados reais e atualizado a cada partida.
 */
const construirRanking = (jogadores: Jogador[]): RegistroRanking[] =>
  [...jogadores]
    .map((jogador) => ({
      jogadorId: jogador.id,
      nomeJogador: jogador.nome,
      melhorPontuacao: jogador.estatisticas.melhorPontuacao,
      totalPartidas: jogador.estatisticas.totalPartidas,
      totalAcertos: jogador.estatisticas.totalAcertos,
      modoFavorito: jogador.estatisticas.modoFavorito,
      atualizadoEm: jogador.atualizadoEm,
    }))
    .sort((atual, proximo) => proximo.melhorPontuacao - atual.melhorPontuacao || proximo.totalAcertos - atual.totalAcertos);

/**
 * Objetivo: criar a loja global da aplicação com estado persistido localmente.
 * Parâmetros: nenhum.
 * Retorno: hook Zustand da aplicação.
 * Regra de negócio: a loja centraliza cadastro, configuração, ranking e progresso.
 */
export const usarLojaAplicacao = create<EstadoAplicacao>((set, get) => ({
  inicializado: false,
  erroInicializacao: null,
  jogadores: [],
  jogadorAtivoId: null,
  configuracao: configuracaoPadrao,
  partidas: [],
  ranking: [],
  /**
   * Objetivo: carregar o estado persistido para memória.
   * Parâmetros: nenhum.
   * Retorno: nenhum.
   * Regra de negócio: falhas de carregamento mantêm a aplicação utilizável.
   */
  inicializar: () => {
    try {
      const estado = carregarEstadoPersistido();
      set({
        inicializado: true,
        erroInicializacao: null,
        jogadores: estado.jogadores,
        jogadorAtivoId: estado.jogadorAtivoId,
        configuracao: estado.configuracao,
        partidas: estado.partidas,
        ranking: estado.ranking,
      });
    } catch (erro) {
      set({
        inicializado: true,
        erroInicializacao: 'Não foi possível carregar os dados salvos.',
      });
      console.warn('Erro ao inicializar a aplicação.', erro);
    }
  },
  /**
   * Objetivo: cadastrar um novo jogador com estatísticas iniciais.
   * Parâmetros: nome e faixaEtaria representam o perfil da criança.
   * Retorno: identificador do jogador criado.
   * Regra de negócio: o novo jogador se torna ativo imediatamente.
   */
  cadastrarJogador: (nome, faixaEtaria) => {
    const agora = new Date().toISOString();
    const novoJogador: Jogador = {
      id: gerarId(),
      nome: nome.trim(),
      faixaEtaria,
      criadoEm: agora,
      atualizadoEm: agora,
      estatisticas: criarEstatisticasIniciais(),
      conquistas: [],
    };

    set((estado) => {
      const jogadores = [...estado.jogadores, novoJogador];
      const proximoEstado = {
        ...estado,
        jogadores,
        jogadorAtivoId: novoJogador.id,
      };
      persistirEstado(proximoEstado);
      return proximoEstado;
    });

    return novoJogador.id;
  },
  /**
   * Objetivo: alterar o jogador ativo da sessão.
   * Parâmetros: jogadorId identifica o perfil selecionado.
   * Retorno: nenhum.
   * Regra de negócio: a troca só acontece quando o jogador existe.
   */
  trocarJogadorAtivo: (jogadorId) => {
    const jogadorExiste = get().jogadores.some((jogador) => jogador.id === jogadorId);

    if (!jogadorExiste) {
      return;
    }

    set((estado) => {
      const proximoEstado = { ...estado, jogadorAtivoId: jogadorId };
      persistirEstado(proximoEstado);
      return proximoEstado;
    });
  },
  /**
   * Objetivo: atualizar as configurações gerais do jogo.
   * Parâmetros: parcial representa apenas os campos modificados.
   * Retorno: nenhum.
   * Regra de negócio: as preferências são persistidas imediatamente.
   */
  atualizarConfiguracao: (parcial) => {
    set((estado) => {
      const proximoEstado = {
        ...estado,
        configuracao: {
          ...estado.configuracao,
          ...parcial,
        },
      };
      persistirEstado(proximoEstado);
      return proximoEstado;
    });
  },
  /**
   * Objetivo: registrar uma partida concluída e atualizar progresso agregado.
   * Parâmetros: partida representa o resumo da sessão jogada.
   * Retorno: conquistas desbloqueadas nessa partida.
   * Regra de negócio: ranking, estatísticas e conquistas são derivados do histórico confiável.
   */
  registrarPartida: (partida) => {
    let novasConquistas: CodigoConquista[] = [];

    set((estado) => {
      const jogadores = estado.jogadores.map((jogador) => {
        if (jogador.id !== partida.jogadorId) {
          return jogador;
        }

        const desempenhoAtualizado = {
          ...jogador.estatisticas.desempenhoPorModo,
          [partida.modo]: {
            ...jogador.estatisticas.desempenhoPorModo[partida.modo],
            partidas: jogador.estatisticas.desempenhoPorModo[partida.modo].partidas + 1,
            acertos: jogador.estatisticas.desempenhoPorModo[partida.modo].acertos + partida.acertos,
            erros: jogador.estatisticas.desempenhoPorModo[partida.modo].erros + partida.erros,
            melhorPontuacao: Math.max(
              jogador.estatisticas.desempenhoPorModo[partida.modo].melhorPontuacao,
              partida.pontuacao,
            ),
            tempoTotalSegundos:
              jogador.estatisticas.desempenhoPorModo[partida.modo].tempoTotalSegundos + partida.tempoTotalSegundos,
          },
        };

        const estatisticasAtualizadas = {
          ...jogador.estatisticas,
          totalPartidas: jogador.estatisticas.totalPartidas + 1,
          totalAcertos: jogador.estatisticas.totalAcertos + partida.acertos,
          totalErros: jogador.estatisticas.totalErros + partida.erros,
          fasesConcluidas:
            jogador.estatisticas.fasesConcluidas + partida.rodadas.filter((rodada) => rodada.acertou).length,
          tempoJogadoSegundos: jogador.estatisticas.tempoJogadoSegundos + partida.tempoTotalSegundos,
          melhorPontuacao: Math.max(jogador.estatisticas.melhorPontuacao, partida.pontuacao),
          modoFavorito: descobrirModoFavorito(desempenhoAtualizado),
          desempenhoPorModo: desempenhoAtualizado,
        };

        const jogadorAtualizado: Jogador = {
          ...jogador,
          atualizadoEm: new Date().toISOString(),
          estatisticas: estatisticasAtualizadas,
          conquistas: jogador.conquistas,
        };

        novasConquistas = calcularNovasConquistas(jogadorAtualizado, partida);

        return {
          ...jogadorAtualizado,
          conquistas: [...new Set([...jogador.conquistas, ...novasConquistas])],
        };
      });

      const partidas = [partida, ...estado.partidas];
      const ranking = construirRanking(jogadores);
      const proximoEstado = {
        ...estado,
        jogadores,
        partidas,
        ranking,
      };

      persistirEstado(proximoEstado);
      return proximoEstado;
    });

    return novasConquistas;
  },
  /**
   * Objetivo: remover dados persistidos e restaurar o estado padrão.
   * Parâmetros: nenhum.
   * Retorno: nenhum.
   * Regra de negócio: a redefinição afeta jogadores, partidas, ranking e configurações.
   */
  redefinirProgresso: () => {
    redefinirEstadoPersistido();
    set({
      inicializado: true,
      erroInicializacao: null,
      jogadores: [],
      jogadorAtivoId: null,
      configuracao: configuracaoPadrao,
      partidas: [],
      ranking: [],
    });
  },
}));
