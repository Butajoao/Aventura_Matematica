import { Cartao } from '@/components/comum/Cartao';
import { PerguntaMatematica } from '@/types/modelos';

interface PropriedadesCartaoPergunta {
  pergunta: PerguntaMatematica;
}

/**
 * Objetivo: apresentar a pergunta atual de forma central e legível.
 * Parâmetros: pergunta contém enunciado e metadados da fase.
 * Retorno: componente visual da pergunta.
 * Regra de negócio: o texto é curto e com hierarquia clara para o público infantil.
 */
export const CartaoPergunta = ({ pergunta }: PropriedadesCartaoPergunta) => (
  <Cartao className="bg-[linear-gradient(145deg,_rgba(255,255,255,0.95),_rgba(234,245,255,0.96))] p-6 sm:p-8">
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <span className="rounded-full bg-[#EAF5FF] px-3 py-1 text-xs font-bold uppercase tracking-wide text-marca-azul">
        Fase {pergunta.fase}
      </span>
      <span className="rounded-full bg-[#FFF4D6] px-3 py-1 text-xs font-bold uppercase tracking-wide text-marca-noite">
        {pergunta.nivel}
      </span>
    </div>
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Desafio da vez</p>
    <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-marca-noite sm:text-4xl">
      {pergunta.enunciado}
    </h2>
  </Cartao>
);
