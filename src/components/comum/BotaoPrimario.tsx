import { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

interface PropriedadesBotaoPrimario extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'primaria' | 'secundaria' | 'suave';
  bloco?: boolean;
}

/**
 * Objetivo: renderizar um botão reutilizável com foco visual consistente.
 * Parâmetros: propriedades do botão HTML e variações de estilo.
 * Retorno: componente visual interativo.
 * Regra de negócio: o estado desabilitado sempre reduz contraste e impede clique.
 */
export const BotaoPrimario = ({
  children,
  className,
  variante = 'primaria',
  bloco = false,
  ...propriedades
}: PropriedadesBotaoPrimario) => {
  const estilosPorVariante = {
    primaria: 'bg-marca-azul text-white hover:bg-[#1457a8] focus-visible:ring-[#8FC3FF]',
    secundaria: 'bg-white text-marca-noite border border-[#B7D7F8] hover:bg-[#F4FAFF] focus-visible:ring-[#8FC3FF]',
    suave: 'bg-[#FFF4D6] text-marca-noite hover:bg-[#FFE7A1] focus-visible:ring-[#F8D96A]',
  };

  return (
    <button
      className={clsx(
        'inline-flex min-h-12 items-center justify-center rounded-2xl px-5 py-3 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60',
        estilosPorVariante[variante],
        bloco && 'w-full',
        className,
      )}
      {...propriedades}
    >
      {children}
    </button>
  );
};
