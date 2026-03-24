import { descricoesFaixaEtaria } from '@/data/modos';
import { Cartao } from '@/components/comum/Cartao';
import { FaixaEtaria } from '@/types/modelos';
import { formatarFaixaEtaria } from '@/utils/formatadores';

interface PropriedadesSeletorFaixaEtaria {
  valor: FaixaEtaria;
  aoAlterar: (valor: FaixaEtaria) => void;
}

/**
 * Objetivo: permitir a escolha acessível da faixa etária.
 * Parâmetros: valor atual e função de alteração.
 * Retorno: grupo de opções clicáveis e navegáveis por teclado.
 * Regra de negócio: a descrição ajuda responsáveis a escolher a progressão pedagógica adequada.
 */
export const SeletorFaixaEtaria = ({ valor, aoAlterar }: PropriedadesSeletorFaixaEtaria) => (
  <div className="grid gap-4 md:grid-cols-3">
    {(['5-7', '8-10', '11-12'] as FaixaEtaria[]).map((faixa) => {
      const selecionado = faixa === valor;

      return (
        <button
          key={faixa}
          type="button"
          onClick={() => aoAlterar(faixa)}
          className="text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6D9FF]"
          aria-pressed={selecionado}
        >
          <Cartao
            className={`h-full transition ${
              selecionado ? 'border-[#1C6DD0] bg-[#EAF5FF]' : 'hover:border-[#B7D7F8]'
            }`}
          >
            <p className="font-display text-xl font-bold text-marca-noite">{formatarFaixaEtaria(faixa)}</p>
            <p className="mt-2 text-sm text-slate-600">{descricoesFaixaEtaria[faixa]}</p>
          </Cartao>
        </button>
      );
    })}
  </div>
);
