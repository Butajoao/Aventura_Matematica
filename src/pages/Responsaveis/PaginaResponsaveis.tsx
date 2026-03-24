import { Cartao } from '@/components/comum/Cartao';
import { EstadoVazio } from '@/components/comum/EstadoVazio';
import { PainelResumoResponsaveis } from '@/components/responsaveis/PainelResumoResponsaveis';
import { useDadosAplicacao } from '@/hooks/useDadosAplicacao';
import { calcularPrecisaoPercentual } from '@/utils/estatisticas';
import { formatarFaixaEtaria, formatarModo, formatarTempo } from '@/utils/formatadores';

/**
 * Objetivo: disponibilizar um painel resumido para responsáveis e professores.
 * Parâmetros: nenhum.
 * Retorno: página de acompanhamento pedagógico.
 * Regra de negócio: os dados exibidos partem do jogador ativo para facilitar a leitura.
 */
export const PaginaResponsaveis = () => {
  const { jogadorAtivo } = useDadosAplicacao();

  if (!jogadorAtivo) {
    return (
      <EstadoVazio
        titulo="Nenhum jogador selecionado"
        descricao="Cadastre ou selecione um perfil para visualizar estatísticas e recomendações."
      />
    );
  }

  const precisao = calcularPrecisaoPercentual(
    jogadorAtivo.estatisticas.totalAcertos,
    jogadorAtivo.estatisticas.totalErros,
  );

  return (
    <div className="space-y-6">
      <Cartao className="bg-[linear-gradient(135deg,_#F4FAFF,_#FFFFFF)]">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-marca-azul">Área de responsáveis</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-marca-noite">Acompanhamento de {jogadorAtivo.nome}</h1>
        <p className="mt-3 text-sm text-slate-600">
          Faixa etária: {formatarFaixaEtaria(jogadorAtivo.faixaEtaria)}. Modo favorito:{' '}
          {jogadorAtivo.estatisticas.modoFavorito ? formatarModo(jogadorAtivo.estatisticas.modoFavorito) : 'ainda em definição'}.
        </p>
      </Cartao>

      <div className="grid gap-5 md:grid-cols-4">
        {[
          { rotulo: 'Partidas', valor: jogadorAtivo.estatisticas.totalPartidas },
          { rotulo: 'Acertos totais', valor: jogadorAtivo.estatisticas.totalAcertos },
          { rotulo: 'Erros totais', valor: jogadorAtivo.estatisticas.totalErros },
          { rotulo: 'Precisão', valor: `${precisao}%` },
          { rotulo: 'Fases concluídas', valor: jogadorAtivo.estatisticas.fasesConcluidas },
          { rotulo: 'Tempo jogado', valor: formatarTempo(jogadorAtivo.estatisticas.tempoJogadoSegundos) },
          { rotulo: 'Melhor pontuação', valor: jogadorAtivo.estatisticas.melhorPontuacao },
          { rotulo: 'Conquistas', valor: jogadorAtivo.conquistas.length },
        ].map((item) => (
          <Cartao key={item.rotulo} className="bg-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{item.rotulo}</p>
            <p className="mt-3 font-display text-3xl font-bold text-marca-noite">{item.valor}</p>
          </Cartao>
        ))}
      </div>

      <PainelResumoResponsaveis estatisticas={jogadorAtivo.estatisticas} />
    </div>
  );
};
