import { TabelaRanking } from '@/components/ranking/TabelaRanking';
import { Cartao } from '@/components/comum/Cartao';
import { EstadoVazio } from '@/components/comum/EstadoVazio';
import { usarLojaAplicacao } from '@/lib/lojaAplicacao';

/**
 * Objetivo: exibir o ranking local dos jogadores.
 * Parâmetros: nenhum.
 * Retorno: página de classificação.
 * Regra de negócio: o ranking usa dados persistidos reais e atualizados por partida.
 */
export const PaginaRanking = () => {
  const ranking = usarLojaAplicacao((estado) => estado.ranking);

  if (ranking.length === 0) {
    return (
      <EstadoVazio
        titulo="O ranking ainda está vazio"
        descricao="Jogue algumas partidas para começar a preencher a classificação local."
      />
    );
  }

  return (
    <div className="space-y-6">
      <Cartao className="bg-[linear-gradient(135deg,_#FFF7DE,_#FFFFFF)]">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-marca-noite">Classificação local</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-marca-noite">Ranking dos jogadores</h1>
        <p className="mt-3 text-sm text-slate-600">Veja quem conquistou mais pontos e construiu mais consistência nas partidas.</p>
      </Cartao>
      <TabelaRanking ranking={ranking} />
    </div>
  );
};
