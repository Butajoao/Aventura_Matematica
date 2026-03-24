interface PropriedadesBarraProgresso {
  valorAtual: number;
  valorMaximo: number;
  rotulo: string;
}

/**
 * Objetivo: exibir o avanço da fase ou de qualquer progresso numérico.
 * Parâmetros: valorAtual, valorMaximo e rotulo descrevem o estado exibido.
 * Retorno: barra de progresso acessível.
 * Regra de negócio: o percentual é limitado entre 0 e 100 para evitar distorções visuais.
 */
export const BarraProgresso = ({ valorAtual, valorMaximo, rotulo }: PropriedadesBarraProgresso) => {
  const percentual = Math.min((valorAtual / valorMaximo) * 100, 100);

  return (
    <div aria-label={rotulo}>
      <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-600">
        <span>{rotulo}</span>
        <span>
          {valorAtual}/{valorMaximo}
        </span>
      </div>
      <div className="h-3 rounded-full bg-[#DDEEFE]">
        <div className="h-3 rounded-full bg-gradient-to-r from-marca-azul to-marca-turquesa" style={{ width: `${percentual}%` }} />
      </div>
    </div>
  );
};
