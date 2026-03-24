import { Cartao } from '@/components/comum/Cartao';
import { EstatisticaJogador } from '@/types/modelos';
import { gerarResumoResponsavel } from '@/utils/estatisticas';
import { GraficoDesempenhoSimples } from '@/components/progresso/GraficoDesempenhoSimples';

interface PropriedadesPainelResumoResponsaveis {
  estatisticas: EstatisticaJogador;
}

/**
 * Objetivo: resumir o desempenho pedagógico para responsáveis e professores.
 * Parâmetros: estatisticas representa o consolidado do jogador.
 * Retorno: painel analítico em linguagem clara.
 * Regra de negócio: pontos fortes e pontos de atenção usam leitura simples e não técnica.
 */
export const PainelResumoResponsaveis = ({ estatisticas }: PropriedadesPainelResumoResponsaveis) => {
  const resumo = gerarResumoResponsavel(estatisticas);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
      <Cartao>
        <h3 className="font-display text-2xl font-bold text-marca-noite">Leitura pedagógica</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-[#F2FBF8] p-4">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-marca-turquesa">Pontos fortes</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {resumo.pontosFortes.map((ponto) => (
                <li key={ponto}>{ponto}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-[#FFF6EC] p-4">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D96C40]">Pontos a praticar</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {resumo.pontosParaPraticar.map((ponto) => (
                <li key={ponto}>{ponto}</li>
              ))}
            </ul>
          </div>
        </div>
      </Cartao>

      <Cartao>
        <h3 className="font-display text-2xl font-bold text-marca-noite">Evolução por modo</h3>
        <div className="mt-5">
          <GraficoDesempenhoSimples estatisticas={estatisticas} />
        </div>
      </Cartao>
    </div>
  );
};
