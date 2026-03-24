import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { calcularBonusRapidez, calcularPontuacao } from '@/services/calculadoraPontuacao';
import { gerarPergunta, validarResposta } from '@/services/motorPerguntas';
import { reproduzirSom } from '@/services/servicoAudio';
import { usarLojaAplicacao } from '@/lib/lojaAplicacao';
import { gerarId } from '@/utils/aleatorio';
import { CodigoConquista, CodigoModoJogo, FaixaEtaria, NivelDificuldade, Partida, PerguntaMatematica, ResultadoResposta, ResumoRodada } from '@/types/modelos';

interface ParametrosSessao {
  jogadorId: string;
  modo: CodigoModoJogo;
  faixaEtaria: FaixaEtaria;
  dificuldade: NivelDificuldade;
}

interface EstadoSessao {
  perguntaAtual: PerguntaMatematica | null;
  faseAtual: number;
  pontuacao: number;
  vidasRestantes: number;
  sequenciaAtual: number;
  tempoRestante: number;
  carregandoPergunta: boolean;
  concluido: boolean;
  venceu: boolean;
  feedbackAtual: ResultadoResposta | null;
  rodadas: ResumoRodada[];
  novasConquistas: CodigoConquista[];
  responder: (alternativaId: string) => void;
  avancar: () => void;
  reiniciar: () => void;
}

const totalFasesPorPartida = 8;
const vidasPorPartida = 3;

/**
 * Objetivo: administrar toda a sessão de jogo de uma partida.
 * Parâmetros: parametros define jogador, faixa etária, modo e dificuldade.
 * Retorno: estado local e ações necessárias para a página do jogo.
 * Regra de negócio: a sessão é encerrada ao completar as fases ou perder todas as vidas.
 */
export const useSessaoJogo = (parametros: ParametrosSessao): EstadoSessao => {
  const configuracao = usarLojaAplicacao((estado) => estado.configuracao);
  const registrarPartida = usarLojaAplicacao((estado) => estado.registrarPartida);

  const [faseAtual, definirFaseAtual] = useState(1);
  const [pontuacao, definirPontuacao] = useState(0);
  const [vidasRestantes, definirVidasRestantes] = useState(vidasPorPartida);
  const [sequenciaAtual, definirSequenciaAtual] = useState(0);
  const [carregandoPergunta, definirCarregandoPergunta] = useState(true);
  const [perguntaAtual, definirPerguntaAtual] = useState<PerguntaMatematica | null>(null);
  const [tempoRestante, definirTempoRestante] = useState(0);
  const [feedbackAtual, definirFeedbackAtual] = useState<ResultadoResposta | null>(null);
  const [rodadas, definirRodadas] = useState<ResumoRodada[]>([]);
  const [concluido, definirConcluido] = useState(false);
  const [venceu, definirVenceu] = useState(false);
  const [novasConquistas, definirNovasConquistas] = useState<CodigoConquista[]>([]);
  const [sequenciaMaxima, definirSequenciaMaxima] = useState(0);
  const assinaturasRecentes = useRef<string[]>([]);
  const totalTempoUsado = useRef(0);

  /**
   * Objetivo: carregar a próxima pergunta respeitando o histórico recente.
   * Parâmetros: fase define o nível progressivo atual.
   * Retorno: nenhum.
   * Regra de negócio: o histórico recente limita repetições excessivas dentro da partida.
   */
  const carregarPergunta = useCallback((fase: number): void => {
    definirCarregandoPergunta(true);
    const pergunta = gerarPergunta(
      parametros.modo,
      parametros.faixaEtaria,
      parametros.dificuldade,
      fase,
      assinaturasRecentes.current,
    );
    assinaturasRecentes.current = [...assinaturasRecentes.current.slice(-5), pergunta.assinatura];
    definirPerguntaAtual(pergunta);
    definirTempoRestante(pergunta.tempoLimiteSegundos);
    definirFeedbackAtual(null);
    definirCarregandoPergunta(false);
  }, [parametros.dificuldade, parametros.faixaEtaria, parametros.modo]);

  /**
   * Objetivo: finalizar a sessão e persistir a partida no histórico.
   * Parâmetros: partidaVencida indica se a criança completou a rodada principal.
   * Retorno: nenhum.
   * Regra de negócio: a persistência só ocorre uma vez por sessão concluída.
   */
  const finalizarSessao = useCallback((partidaVencida: boolean): void => {
    if (concluido) {
      return;
    }

    const partida: Partida = {
      id: gerarId(),
      jogadorId: parametros.jogadorId,
      modo: parametros.modo,
      dificuldade: parametros.dificuldade,
      faseMaxima: faseAtual,
      pontuacao,
      acertos: rodadas.filter((rodada) => rodada.acertou).length,
      erros: rodadas.filter((rodada) => !rodada.acertou).length,
      tempoTotalSegundos: totalTempoUsado.current,
      sequenciaMaxima,
      concluidaComVitoria: partidaVencida,
      criadoEm: new Date().toISOString(),
      rodadas,
    };

    const conquistas = registrarPartida(partida);
    definirNovasConquistas(conquistas);
    definirConcluido(true);
    definirVenceu(partidaVencida);
  }, [concluido, faseAtual, parametros.dificuldade, parametros.jogadorId, parametros.modo, pontuacao, registrarPartida, rodadas, sequenciaMaxima]);

  useEffect(() => {
    carregarPergunta(1);
  }, [carregarPergunta]);

  /**
   * Objetivo: tratar uma resposta do jogador e atualizar feedback imediato.
   * Parâmetros: alternativaId identifica a opção escolhida e expirouTempo sinaliza resposta automática.
   * Retorno: nenhum.
   * Regra de negócio: erros por tempo também consomem vida, mas mostram a correção com acolhimento.
   */
  const responderInterno = useCallback((alternativaId: string, expirouTempo = false): void => {
    if (!perguntaAtual || feedbackAtual || concluido) {
      return;
    }

    const acertou = !expirouTempo && validarResposta(perguntaAtual, alternativaId);
    const tempoUsado = perguntaAtual.tempoLimiteSegundos - tempoRestante;
    const pontosGanhos = calcularPontuacao({
      dificuldade: parametros.dificuldade,
      acertou,
      sequenciaAtual,
      tempoRestanteSegundos: tempoRestante,
      tempoLimiteSegundos: perguntaAtual.tempoLimiteSegundos,
    });
    const bonusRapidez = acertou ? calcularBonusRapidez(tempoRestante, perguntaAtual.tempoLimiteSegundos) : 0;

    totalTempoUsado.current += Math.max(tempoUsado, 1);
    definirPontuacao((valorAtual) => Math.max(valorAtual + pontosGanhos, 0));
    definirSequenciaAtual((valorAtual) => {
      const novaSequencia = acertou ? valorAtual + 1 : 0;
      definirSequenciaMaxima((valorMaximo) => Math.max(valorMaximo, novaSequencia));
      return novaSequencia;
    });
    definirVidasRestantes((valorAtual) => (acertou ? valorAtual : valorAtual - 1));
    definirRodadas((listaAtual) => [
      ...listaAtual,
      {
        perguntaId: perguntaAtual.id,
        acertou,
        tempoRespostaSegundos: tempoUsado,
        pontosGanhos,
      },
    ]);

    const respostaCorreta = perguntaAtual.alternativas.find((alternativa) => alternativa.correta);

    definirFeedbackAtual({
      acertou,
      alternativaSelecionadaId: alternativaId,
      respostaCorretaId: respostaCorreta?.id ?? alternativaId,
      mensagem: acertou
        ? 'Muito bem! Você acertou.'
        : expirouTempo
          ? 'O tempo acabou, mas tudo bem. Vamos aprender juntos.'
          : 'Quase lá! Vamos olhar a resposta certa.',
      explicacao: perguntaAtual.explicacao,
      pontosGanhos,
      bonusRapidez,
    });

    void reproduzirSom(acertou ? '/sons/acerto.mp3' : '/sons/erro.mp3', configuracao);
  }, [concluido, configuracao, feedbackAtual, parametros.dificuldade, perguntaAtual, sequenciaAtual, tempoRestante]);

  /**
   * Objetivo: expor a ação pública de responder.
   * Parâmetros: alternativaId identifica a opção escolhida.
   * Retorno: nenhum.
   * Regra de negócio: delega para a função interna que centraliza validações.
   */
  const responder = useCallback((alternativaId: string): void => {
    responderInterno(alternativaId);
  }, [responderInterno]);

  useEffect(() => {
    if (!perguntaAtual || feedbackAtual || concluido) {
      return;
    }

    const temporizador = window.setInterval(() => {
      definirTempoRestante((tempoAtual) => {
        if (tempoAtual <= 1) {
          window.clearInterval(temporizador);
          if (perguntaAtual) {
            const alternativaCorreta = perguntaAtual.alternativas.find((alternativa) => alternativa.correta);

            if (alternativaCorreta) {
              responderInterno(alternativaCorreta.id, true);
            }
          }
          return 0;
        }

        return tempoAtual - 1;
      });
    }, 1000);

    return () => window.clearInterval(temporizador);
  }, [concluido, feedbackAtual, perguntaAtual, responderInterno]);

  /**
   * Objetivo: avançar a sessão para a próxima fase ou concluir a partida.
   * Parâmetros: nenhum.
   * Retorno: nenhum.
   * Regra de negócio: a sessão termina se não houver vidas ou se todas as fases forem concluídas.
   */
  const avancar = useCallback((): void => {
    if (!feedbackAtual) {
      return;
    }

    const vidasFinais = feedbackAtual.acertou ? vidasRestantes : vidasRestantes;

    if (vidasFinais <= 0) {
      finalizarSessao(false);
      return;
    }

    if (faseAtual >= totalFasesPorPartida) {
      finalizarSessao(true);
      return;
    }

    const proximaFase = faseAtual + 1;
    definirFaseAtual(proximaFase);
    carregarPergunta(proximaFase);
  }, [carregarPergunta, faseAtual, feedbackAtual, finalizarSessao, vidasRestantes]);

  /**
   * Objetivo: reiniciar a sessão inteira do jogo.
   * Parâmetros: nenhum.
   * Retorno: nenhum.
   * Regra de negócio: usado quando a criança deseja tentar novamente a mesma configuração.
   */
  const reiniciar = useCallback((): void => {
    assinaturasRecentes.current = [];
    totalTempoUsado.current = 0;
    definirFaseAtual(1);
    definirPontuacao(0);
    definirVidasRestantes(vidasPorPartida);
    definirSequenciaAtual(0);
    definirRodadas([]);
    definirConcluido(false);
    definirVenceu(false);
    definirNovasConquistas([]);
    definirSequenciaMaxima(0);
    carregarPergunta(1);
  }, [carregarPergunta]);

  return useMemo(
    () => ({
      perguntaAtual,
      faseAtual,
      pontuacao,
      vidasRestantes,
      sequenciaAtual,
      tempoRestante,
      carregandoPergunta,
      concluido,
      venceu,
      feedbackAtual,
      rodadas,
      novasConquistas,
      responder,
      avancar,
      reiniciar,
    }),
    [
      perguntaAtual,
      faseAtual,
      pontuacao,
      vidasRestantes,
      sequenciaAtual,
      tempoRestante,
      carregandoPergunta,
      concluido,
      venceu,
      feedbackAtual,
      rodadas,
      novasConquistas,
      responder,
      avancar,
      reiniciar,
    ],
  );
};
