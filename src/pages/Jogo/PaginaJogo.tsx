import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BotaoPrimario } from '@/components/comum/BotaoPrimario';
import { Cartao } from '@/components/comum/Cartao';
import { EstadoVazio } from '@/components/comum/EstadoVazio';
import { AlternativasResposta } from '@/components/jogo/AlternativasResposta';
import { BarraProgresso } from '@/components/jogo/BarraProgresso';
import { CartaoPergunta } from '@/components/jogo/CartaoPergunta';
import { ModalResultado } from '@/components/jogo/ModalResultado';
import { PainelPontuacao } from '@/components/jogo/PainelPontuacao';
import { Temporizador } from '@/components/jogo/Temporizador';
import { CartaoConquista } from '@/components/progresso/CartaoConquista';
import { conquistasDisponiveis } from '@/data/modos';
import { useDadosAplicacao } from '@/hooks/useDadosAplicacao';
import { useSessaoJogo } from '@/hooks/useSessaoJogo';
import { CodigoModoJogo, NivelDificuldade } from '@/types/modelos';

const modosValidos: CodigoModoJogo[] = ['soma', 'subtracao', 'multiplicacao', 'divisao', 'comparacao', 'sequencia', 'misto'];
const dificuldadesValidas: NivelDificuldade[] = ['facil', 'medio', 'dificil'];

interface PropriedadesConteudoPartida {
  jogadorId: string;
  faixaEtaria: '5-7' | '8-10' | '11-12';
  modo: CodigoModoJogo;
  dificuldade: NivelDificuldade;
  melhorPontuacao: number;
}

/**
 * Objetivo: renderizar o conteúdo jogável quando os parâmetros já foram validados.
 * Parâmetros: propriedades consolidadas da sessão.
 * Retorno: tela de partida em andamento ou concluída.
 * Regra de negócio: o hook da sessão é chamado apenas no componente com entrada válida.
 */
const ConteudoPartida = ({
  jogadorId,
  faixaEtaria,
  modo,
  dificuldade,
  melhorPontuacao,
}: PropriedadesConteudoPartida) => {
  const navigate = useNavigate();
  const sessao = useSessaoJogo({
    jogadorId,
    modo,
    faixaEtaria,
    dificuldade,
  });

  if (!sessao.perguntaAtual) {
    return (
      <Cartao className="text-center">
        <p className="font-semibold text-slate-600">Preparando a próxima pergunta...</p>
      </Cartao>
    );
  }

  if (sessao.concluido) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <Cartao className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-marca-azul">Resultado final</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-marca-noite">
            {sessao.venceu ? 'Missão concluída com sucesso!' : 'Vamos tentar mais uma vez?'}
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Pontuação final: <span className="font-bold text-marca-azul">{sessao.pontuacao}</span>
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <BotaoPrimario onClick={sessao.reiniciar}>Jogar novamente</BotaoPrimario>
            <Link to="/ranking">
              <BotaoPrimario variante="secundaria">Ver ranking</BotaoPrimario>
            </Link>
            <BotaoPrimario variante="suave" onClick={() => navigate('/modos')}>
              Trocar modo
            </BotaoPrimario>
          </div>
        </Cartao>

        {sessao.novasConquistas.length > 0 ? (
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-marca-noite">Novas conquistas</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {conquistasDisponiveis
                .filter((conquista) => sessao.novasConquistas.includes(conquista.codigo))
                .map((conquista) => (
                  <CartaoConquista key={conquista.codigo} conquista={conquista} desbloqueada />
                ))}
            </div>
          </section>
        ) : null}
      </div>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.72fr,1.28fr]">
      <div className="space-y-6">
        <PainelPontuacao
          pontuacao={sessao.pontuacao}
          vidasRestantes={sessao.vidasRestantes}
          sequenciaAtual={sessao.sequenciaAtual}
          melhorPontuacao={melhorPontuacao}
        />
        <Temporizador tempoRestante={sessao.tempoRestante} tempoTotal={sessao.perguntaAtual.tempoLimiteSegundos} />
        <Cartao>
          <BarraProgresso valorAtual={sessao.faseAtual} valorMaximo={8} rotulo="Fases da rodada" />
        </Cartao>
      </div>

      <div className="space-y-6">
        <CartaoPergunta pergunta={sessao.perguntaAtual} />
        <AlternativasResposta
          alternativas={sessao.perguntaAtual.alternativas}
          desabilitado={Boolean(sessao.feedbackAtual)}
          aoResponder={sessao.responder}
        />
        {sessao.feedbackAtual ? <ModalResultado resultado={sessao.feedbackAtual} aoContinuar={sessao.avancar} /> : null}
      </div>
    </div>
  );
};

/**
 * Objetivo: executar o fluxo principal da partida.
 * Parâmetros: nenhum.
 * Retorno: página jogável com fases, timer, pontuação e feedback.
 * Regra de negócio: a rota depende de jogador ativo e parâmetros válidos de modo e dificuldade.
 */
export const PaginaJogo = () => {
  const [parametrosRota] = useSearchParams();
  const modo = parametrosRota.get('modo');
  const dificuldade = parametrosRota.get('dificuldade');
  const { jogadorAtivo } = useDadosAplicacao();

  if (!jogadorAtivo || !modo || !dificuldade || !modosValidos.includes(modo as CodigoModoJogo) || !dificuldadesValidas.includes(dificuldade as NivelDificuldade)) {
    return (
      <EstadoVazio
        titulo="Escolha um desafio para começar"
        descricao="Cadastre um jogador e selecione um modo antes de iniciar a partida."
      />
    );
  }

  return (
    <ConteudoPartida
      jogadorId={jogadorAtivo.id}
      faixaEtaria={jogadorAtivo.faixaEtaria}
      modo={modo as CodigoModoJogo}
      dificuldade={dificuldade as NivelDificuldade}
      melhorPontuacao={jogadorAtivo.estatisticas.melhorPontuacao}
    />
  );
};
