import { Cartao } from '@/components/comum/Cartao';
import { RegistroRanking } from '@/types/modelos';
import { formatarData, formatarModo } from '@/utils/formatadores';

interface PropriedadesTabelaRanking {
  ranking: RegistroRanking[];
}

/**
 * Objetivo: apresentar o ranking local de desempenho dos jogadores.
 * Parâmetros: ranking contém os registros ordenados.
 * Retorno: tabela responsiva de classificação.
 * Regra de negócio: os dados exibidos são derivados do histórico salvo localmente.
 */
export const TabelaRanking = ({ ranking }: PropriedadesTabelaRanking) => (
  <Cartao className="overflow-hidden p-0">
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-[#E8F1F9] text-left">
        <thead className="bg-[#F4FAFF] text-xs uppercase tracking-[0.2em] text-slate-500">
          <tr>
            <th className="px-4 py-4">Posição</th>
            <th className="px-4 py-4">Jogador</th>
            <th className="px-4 py-4">Melhor pontuação</th>
            <th className="px-4 py-4">Partidas</th>
            <th className="px-4 py-4">Acertos</th>
            <th className="px-4 py-4">Modo favorito</th>
            <th className="px-4 py-4">Atualizado em</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EEF4FA] text-sm text-slate-700">
          {ranking.map((registro, indice) => (
            <tr key={registro.jogadorId}>
              <td className="px-4 py-4 font-bold text-marca-noite">#{indice + 1}</td>
              <td className="px-4 py-4">{registro.nomeJogador}</td>
              <td className="px-4 py-4 font-bold text-marca-azul">{registro.melhorPontuacao}</td>
              <td className="px-4 py-4">{registro.totalPartidas}</td>
              <td className="px-4 py-4">{registro.totalAcertos}</td>
              <td className="px-4 py-4">{registro.modoFavorito ? formatarModo(registro.modoFavorito) : 'Ainda sem favorito'}</td>
              <td className="px-4 py-4">{formatarData(registro.atualizadoEm)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Cartao>
);
