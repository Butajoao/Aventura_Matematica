import { HTMLAttributes } from 'react';
import clsx from 'clsx';

/**
 * Objetivo: encapsular um contêiner visual reutilizável para informações da interface.
 * Parâmetros: propriedades HTML padrão da div.
 * Retorno: componente visual com borda, sombra e espaçamento consistente.
 * Regra de negócio: o cartão segue o mesmo padrão visual em todas as páginas.
 */
export const Cartao = ({ className, children, ...propriedades }: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={clsx(
      'rounded-4xl border border-white/70 bg-white/90 p-5 shadow-ludico backdrop-blur-sm',
      className,
    )}
    {...propriedades}
  >
    {children}
  </div>
);
