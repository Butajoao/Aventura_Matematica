import { Search } from 'lucide-react';
import { Cartao } from '@/components/comum/Cartao';

interface PropriedadesEstadoVazio {
  titulo: string;
  descricao: string;
}

/**
 * Objetivo: exibir um estado vazio amigável quando não houver dados.
 * Parâmetros: titulo e descricao descrevem o contexto da ausência de dados.
 * Retorno: componente visual de feedback.
 * Regra de negócio: sempre oferece linguagem acolhedora e objetiva.
 */
export const EstadoVazio = ({ titulo, descricao }: PropriedadesEstadoVazio) => (
  <Cartao className="flex min-h-56 flex-col items-center justify-center gap-3 text-center">
    <div className="rounded-full bg-[#EAF5FF] p-4 text-marca-azul">
      <Search size={28} />
    </div>
    <h3 className="font-display text-xl font-bold text-marca-noite">{titulo}</h3>
    <p className="max-w-md text-sm text-slate-600">{descricao}</p>
  </Cartao>
);
