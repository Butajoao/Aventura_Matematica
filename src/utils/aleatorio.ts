/**
 * Objetivo: gerar um número inteiro aleatório entre limites inclusivos.
 * Parâmetros: valorMinimo e valorMaximo definem o intervalo permitido.
 * Retorno: número inteiro sorteado.
 * Regra de negócio: o intervalo sempre inclui os dois extremos.
 */
export const gerarInteiroAleatorio = (valorMinimo: number, valorMaximo: number): number => {
  const minimo = Math.ceil(valorMinimo);
  const maximo = Math.floor(valorMaximo);
  return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
};

/**
 * Objetivo: embaralhar uma lista sem alterar o array original.
 * Parâmetros: itens representa a coleção que será embaralhada.
 * Retorno: nova lista com ordem aleatória.
 * Regra de negócio: a função usa Fisher-Yates para distribuição mais equilibrada.
 */
export const embaralharLista = <T>(itens: T[]): T[] => {
  const copia = [...itens];

  for (let indice = copia.length - 1; indice > 0; indice -= 1) {
    const indiceAleatorio = gerarInteiroAleatorio(0, indice);
    [copia[indice], copia[indiceAleatorio]] = [copia[indiceAleatorio], copia[indice]];
  }

  return copia;
};

/**
 * Objetivo: escolher um item aleatório de uma lista.
 * Parâmetros: itens representa a coleção de origem.
 * Retorno: item selecionado da lista.
 * Regra de negócio: a função considera que a lista não está vazia.
 */
export const escolherItemAleatorio = <T>(itens: T[]): T => {
  const indice = gerarInteiroAleatorio(0, itens.length - 1);
  return itens[indice];
};

/**
 * Objetivo: gerar um identificador simples para entidades locais.
 * Parâmetros: nenhum.
 * Retorno: texto único o suficiente para uso em armazenamento local.
 * Regra de negócio: combina tempo atual com parte aleatória para reduzir colisões.
 */
export const gerarId = (): string => `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
