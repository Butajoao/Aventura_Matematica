import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BotaoPrimario } from '@/components/comum/BotaoPrimario';
import { Cartao } from '@/components/comum/Cartao';
import { CartaoModoJogo } from '@/components/jogo/CartaoModoJogo';
import { modosDeJogo } from '@/data/modos';
import { useDadosAplicacao } from '@/hooks/useDadosAplicacao';
import { CodigoModoJogo, NivelDificuldade } from '@/types/modelos';
import { formatarDificuldade, formatarFaixaEtaria } from '@/utils/formatadores';

/**
 * Objetivo: permitir a seleção do modo e da dificuldade da partida.
 * Parâmetros: nenhum.
 * Retorno: página de preparação do jogo.
 * Regra de negócio: o usuário precisa ter um jogador ativo para iniciar uma partida.
 */
export const PaginaSelecaoModo = () => {
  const navigate = useNavigate();
  const { jogadorAtivo } = useDadosAplicacao();
  const [modoSelecionado, definirModoSelecionado] = useState<CodigoModoJogo>('soma');
  const [dificuldade, definirDificuldade] = useState<NivelDificuldade>('facil');

  const modoAtual = useMemo(
    () => modosDeJogo.find((modo) => modo.codigo === modoSelecionado) ?? modosDeJogo[0],
    [modoSelecionado],
  );

  return (
    <div className="space-y-6">
      <Cartao className="bg-[linear-gradient(135deg,_#EAF5FF,_#FFFFFF)]">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-marca-azul">Preparar partida</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-marca-noite">Escolha um desafio para jogar</h1>
        <p className="mt-3 text-sm text-slate-600">
          {jogadorAtivo
            ? `${jogadorAtivo.nome} está pronto para praticar com a faixa ${formatarFaixaEtaria(jogadorAtivo.faixaEtaria)}.`
            : 'Crie ou selecione um jogador antes de começar.'}
        </p>
        {!jogadorAtivo ? (
          <div className="mt-5">
            <BotaoPrimario onClick={() => navigate('/cadastro-jogador')}>Cadastrar jogador</BotaoPrimario>
          </div>
        ) : null}
      </Cartao>

      <div className="grid gap-6 xl:grid-cols-[1.35fr,0.65fr]">
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {modosDeJogo.map((modo) => (
            <CartaoModoJogo
              key={modo.codigo}
              modo={modo}
              selecionado={modo.codigo === modoSelecionado}
              aoSelecionar={() => definirModoSelecionado(modo.codigo)}
            />
          ))}
        </section>

        <Cartao className="h-fit">
          <h2 className="font-display text-2xl font-bold text-marca-noite">Configuração da rodada</h2>
          <p className="mt-2 text-sm text-slate-600">{modoAtual.descricao}</p>
          <div className="mt-6 space-y-3">
            {(['facil', 'medio', 'dificil'] as NivelDificuldade[]).map((nivel) => (
              <button
                key={nivel}
                type="button"
                onClick={() => definirDificuldade(nivel)}
                className={`w-full rounded-3xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6D9FF] ${
                  dificuldade === nivel ? 'border-marca-azul bg-[#EAF5FF]' : 'border-[#E8F1F9] bg-white hover:bg-[#F8FBFF]'
                }`}
              >
                <p className="font-display text-xl font-bold text-marca-noite">{formatarDificuldade(nivel)}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {nivel === 'facil'
                    ? 'Mais tempo, menos alternativas e evolução suave.'
                    : nivel === 'medio'
                      ? 'Equilíbrio entre velocidade, variedade e pontuação.'
                      : 'Mais alternativas, menos tempo e bônus maiores.'}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <BotaoPrimario
              bloco
              disabled={!jogadorAtivo}
              onClick={() => navigate(`/jogo?modo=${modoSelecionado}&dificuldade=${dificuldade}`)}
            >
              Iniciar partida
            </BotaoPrimario>
          </div>
        </Cartao>
      </div>
    </div>
  );
};
