import { BotaoPrimario } from '@/components/comum/BotaoPrimario';
import { Cartao } from '@/components/comum/Cartao';
import { ResultadoResposta } from '@/types/modelos';

interface PropriedadesModalResultado {
  resultado: ResultadoResposta;
  aoContinuar: () => void;
}

/**
 * Objetivo: mostrar o feedback educativo após cada resposta.
 * Parâmetros: resultado resume o retorno pedagógico e aoContinuar avança a sessão.
 * Retorno: painel de feedback.
 * Regra de negócio: mensagens negativas são evitadas e sempre existe explicação simples.
 */
export const ModalResultado = ({ resultado, aoContinuar }: PropriedadesModalResultado) => (
  <Cartao className="border-2 border-[#D9E9FF] bg-white">
    <p className={`text-sm font-bold uppercase tracking-[0.2em] ${resultado.acertou ? 'text-marca-turquesa' : 'text-[#D96C40]'}`}>
      {resultado.acertou ? 'Resposta certa' : 'Hora de aprender'}
    </p>
    <h3 className="mt-3 font-display text-2xl font-bold text-marca-noite">{resultado.mensagem}</h3>
    <p className="mt-3 text-sm leading-6 text-slate-600">{resultado.explicacao}</p>
    <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-slate-600">
      <span className="rounded-full bg-[#F3F9FF] px-3 py-1">Pontos: {resultado.pontosGanhos}</span>
      {resultado.acertou ? <span className="rounded-full bg-[#ECFFF8] px-3 py-1">Bônus de rapidez: {resultado.bonusRapidez}</span> : null}
    </div>
    <div className="mt-5">
      <BotaoPrimario onClick={aoContinuar}>Continuar</BotaoPrimario>
    </div>
  </Cartao>
);
