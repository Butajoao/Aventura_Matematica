import { PropsWithChildren } from 'react';
import { Cabecalho } from '@/components/layout/Cabecalho';
import { Rodape } from '@/components/layout/Rodape';
import { usarLojaAplicacao } from '@/lib/lojaAplicacao';

/**
 * Objetivo: aplicar a estrutura principal da aplicação em todas as páginas.
 * Parâmetros: children representa o conteúdo interno da rota.
 * Retorno: layout consistente com cabeçalho, rodapé e fundo temático.
 * Regra de negócio: o conteúdo fica centralizado e com respiro para qualquer dispositivo.
 */
export const LayoutPadrao = ({ children }: PropsWithChildren) => {
  const temaVisual = usarLojaAplicacao((estado) => estado.configuracao.temaVisual);

  const fundoPorTema = {
    oceano:
      'bg-[radial-gradient(circle_at_top,_rgba(50,198,183,0.18),_transparent_35%),linear-gradient(180deg,_#FFF9EE_0%,_#F4FBFF_48%,_#FDFEFF_100%)]',
    floresta:
      'bg-[radial-gradient(circle_at_top,_rgba(143,227,167,0.22),_transparent_35%),linear-gradient(180deg,_#FFFDF4_0%,_#F2FFF7_45%,_#FCFFFD_100%)]',
    ceu: 'bg-[radial-gradient(circle_at_top,_rgba(166,184,255,0.22),_transparent_35%),linear-gradient(180deg,_#FFF9EE_0%,_#F5F3FF_45%,_#FEFDFF_100%)]',
  };

  return (
    <div className={`min-h-screen ${fundoPorTema[temaVisual]}`}>
      <Cabecalho />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      <Rodape />
    </div>
  );
};
