import { ModoJogo } from '@/types/modelos';
import { Cartao } from '@/components/comum/Cartao';

interface PropriedadesCartaoModoJogo {
  modo: ModoJogo;
  selecionado: boolean;
  aoSelecionar: () => void;
}

/**
 * Objetivo: representar visualmente um modo de jogo selecionável.
 * Parâmetros: modo define conteúdo, selecionado controla o destaque e aoSelecionar trata o clique.
 * Retorno: cartão interativo.
 * Regra de negócio: o cartão comunica habilidade principal e reforça o modo escolhido.
 */
export const CartaoModoJogo = ({ modo, selecionado, aoSelecionar }: PropriedadesCartaoModoJogo) => (
  <button
    type="button"
    onClick={aoSelecionar}
    aria-pressed={selecionado}
    className="text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6D9FF]"
  >
    <Cartao
      className={`h-full border-2 transition ${modo.corDestaque} ${
        selecionado ? 'scale-[1.02] border-marca-azul' : 'hover:-translate-y-1'
      }`}
    >
      <div>
        <p className="text-3xl">{modo.icone}</p>
        <h3 className="mt-4 font-display text-xl font-bold text-marca-noite">{modo.titulo}</h3>
        <p className="mt-2 text-sm text-slate-600">{modo.descricao}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {modo.habilidades.map((habilidade) => (
          <span key={habilidade} className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700">
            {habilidade}
          </span>
        ))}
      </div>
    </Cartao>
  </button>
);
