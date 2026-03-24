import { AlternativaResposta as Alternativa } from '@/types/modelos';

interface PropriedadesAlternativasResposta {
  alternativas: Alternativa[];
  desabilitado: boolean;
  aoResponder: (alternativaId: string) => void;
}

/**
 * Objetivo: renderizar as alternativas da pergunta atual.
 * Parâmetros: alternativas define as opções, desabilitado controla interações e aoResponder trata a escolha.
 * Retorno: grade de botões de resposta.
 * Regra de negócio: os botões são grandes e acessíveis para clique ou teclado.
 */
export const AlternativasResposta = ({
  alternativas,
  desabilitado,
  aoResponder,
}: PropriedadesAlternativasResposta) => (
  <div className="grid gap-4 sm:grid-cols-2">
    {alternativas.map((alternativa) => (
      <button
        key={alternativa.id}
        type="button"
        disabled={desabilitado}
        onClick={() => aoResponder(alternativa.id)}
        className="min-h-20 rounded-3xl border-2 border-[#CFE4F8] bg-white px-6 py-5 text-left font-display text-2xl font-bold text-marca-noite shadow-sm transition hover:-translate-y-0.5 hover:border-marca-azul hover:bg-[#F8FBFF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6D9FF] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {alternativa.texto}
      </button>
    ))}
  </div>
);
