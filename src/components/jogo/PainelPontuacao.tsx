import { Award, Heart, Sparkles } from 'lucide-react';
import { Cartao } from '@/components/comum/Cartao';

interface PropriedadesPainelPontuacao {
  pontuacao: number;
  vidasRestantes: number;
  sequenciaAtual: number;
  melhorPontuacao: number;
}

/**
 * Objetivo: mostrar os indicadores principais da sessão de jogo.
 * Parâmetros: pontuação, vidas, sequência e melhor pontuação do jogador.
 * Retorno: painel resumido com métricas de jogo.
 * Regra de negócio: reforça progresso sem poluir a tela principal.
 */
export const PainelPontuacao = ({
  pontuacao,
  vidasRestantes,
  sequenciaAtual,
  melhorPontuacao,
}: PropriedadesPainelPontuacao) => (
  <Cartao className="grid gap-4 md:grid-cols-4">
    {[
      { rotulo: 'Pontuação', valor: pontuacao, icone: <Award className="text-marca-amarelo" /> },
      { rotulo: 'Vidas', valor: vidasRestantes, icone: <Heart className="text-[#FF7F66]" /> },
      { rotulo: 'Sequência', valor: sequenciaAtual, icone: <Sparkles className="text-marca-turquesa" /> },
      { rotulo: 'Recorde', valor: melhorPontuacao, icone: <Award className="text-marca-azul" /> },
    ].map((item) => (
      <div key={item.rotulo} className="flex items-center gap-3 rounded-3xl bg-[#F8FBFF] p-4">
        <div className="rounded-2xl bg-white p-3 shadow-sm">{item.icone}</div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.rotulo}</p>
          <p className="font-display text-2xl font-bold text-marca-noite">{item.valor}</p>
        </div>
      </div>
    ))}
  </Cartao>
);
