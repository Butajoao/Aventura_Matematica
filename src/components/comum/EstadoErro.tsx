import { AlertTriangle } from 'lucide-react';
import { BotaoPrimario } from '@/components/comum/BotaoPrimario';
import { Cartao } from '@/components/comum/Cartao';

interface PropriedadesEstadoErro {
  titulo: string;
  descricao: string;
  aoTentarNovamente?: () => void;
}

/**
 * Objetivo: exibir um estado de erro recuperável.
 * Parâmetros: titulo, descricao e opcionalmente uma ação de recuperação.
 * Retorno: componente visual de erro.
 * Regra de negócio: o componente nunca expõe detalhes técnicos para a criança.
 */
export const EstadoErro = ({ titulo, descricao, aoTentarNovamente }: PropriedadesEstadoErro) => (
  <Cartao className="flex min-h-56 flex-col items-center justify-center gap-4 text-center">
    <div className="rounded-full bg-[#FFF0E8] p-4 text-[#D96C40]">
      <AlertTriangle size={28} />
    </div>
    <h3 className="font-display text-xl font-bold text-marca-noite">{titulo}</h3>
    <p className="max-w-md text-sm text-slate-600">{descricao}</p>
    {aoTentarNovamente ? <BotaoPrimario onClick={aoTentarNovamente}>Tentar novamente</BotaoPrimario> : null}
  </Cartao>
);
