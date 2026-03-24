import { Cartao } from '@/components/comum/Cartao';
import { Conquista } from '@/types/modelos';

interface PropriedadesCartaoConquista {
  conquista: Conquista;
  desbloqueada: boolean;
}

/**
 * Objetivo: apresentar uma conquista e seu estado atual.
 * Parâmetros: conquista define o conteúdo e desbloqueada controla o destaque visual.
 * Retorno: cartão de medalha.
 * Regra de negócio: conquistas bloqueadas continuam visíveis para incentivar progresso.
 */
export const CartaoConquista = ({ conquista, desbloqueada }: PropriedadesCartaoConquista) => (
  <Cartao className={desbloqueada ? 'border-[#8FE3A7] bg-[#F3FFF6]' : 'bg-[#FAFCFE] opacity-80'}>
    <div className="flex items-start gap-4">
      <div className="text-3xl">{conquista.icone}</div>
      <div>
        <h3 className="font-display text-lg font-bold text-marca-noite">{conquista.titulo}</h3>
        <p className="mt-1 text-sm text-slate-600">{conquista.descricao}</p>
        <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
          {desbloqueada ? 'Desbloqueada' : 'Em andamento'}
        </p>
      </div>
    </div>
  </Cartao>
);
