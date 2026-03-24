import { CodigoModoJogo, EstatisticaJogador } from '@/types/modelos';
import { calcularPrecisaoPercentual } from '@/utils/estatisticas';
import { formatarModo } from '@/utils/formatadores';

interface PropriedadesGraficoDesempenhoSimples {
  estatisticas: EstatisticaJogador;
}

/**
 * Objetivo: exibir um gráfico textual simples de desempenho por modo.
 * Parâmetros: estatisticas representa o consolidado do jogador.
 * Retorno: barras percentuais legíveis.
 * Regra de negócio: o gráfico mostra precisão apenas para modos com partidas.
 */
export const GraficoDesempenhoSimples = ({ estatisticas }: PropriedadesGraficoDesempenhoSimples) => (
  <div className="space-y-4">
    {(
      ['soma', 'subtracao', 'multiplicacao', 'divisao', 'comparacao', 'sequencia', 'misto'] as CodigoModoJogo[]
    ).map((modo) => {
      const dados = estatisticas.desempenhoPorModo[modo];
      const percentual = calcularPrecisaoPercentual(dados.acertos, dados.erros);

      return (
        <div key={modo}>
          <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-600">
            <span>{formatarModo(modo)}</span>
            <span>{dados.partidas > 0 ? `${percentual}% de precisão` : 'Sem partidas'}</span>
          </div>
          <div className="h-3 rounded-full bg-[#E8F1F8]">
            <div className="h-3 rounded-full bg-gradient-to-r from-marca-amarelo to-marca-coral" style={{ width: `${percentual}%` }} />
          </div>
        </div>
      );
    })}
  </div>
);
