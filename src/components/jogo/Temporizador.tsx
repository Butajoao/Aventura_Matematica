import { Timer } from 'lucide-react';

interface PropriedadesTemporizador {
  tempoRestante: number;
  tempoTotal: number;
}

/**
 * Objetivo: exibir o tempo restante da pergunta atual.
 * Parâmetros: tempoRestante e tempoTotal controlam o indicador.
 * Retorno: componente visual de contagem regressiva.
 * Regra de negócio: o destaque de cor muda quando o tempo está acabando.
 */
export const Temporizador = ({ tempoRestante, tempoTotal }: PropriedadesTemporizador) => {
  const percentual = (tempoRestante / tempoTotal) * 100;
  const cor = percentual > 50 ? 'bg-marca-turquesa' : percentual > 25 ? 'bg-marca-amarelo' : 'bg-[#FF7F66]';

  return (
    <div className="rounded-3xl border border-white/60 bg-white/90 p-4 shadow-ludico">
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-600">
        <Timer size={18} />
        Tempo restante
      </div>
      <p className="font-display text-3xl font-bold text-marca-noite">{tempoRestante}s</p>
      <div className="mt-3 h-3 rounded-full bg-[#E9F3FB]">
        <div className={`h-3 rounded-full ${cor}`} style={{ width: `${Math.max(percentual, 0)}%` }} />
      </div>
    </div>
  );
};
