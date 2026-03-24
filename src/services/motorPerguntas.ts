import { escolherItemAleatorio, embaralharLista, gerarId, gerarInteiroAleatorio } from '@/utils/aleatorio';
import {
  AlternativaResposta,
  CodigoModoJogo,
  FaixaEtaria,
  NivelDificuldade,
  PerguntaMatematica,
} from '@/types/modelos';

interface FaixaNumerica {
  minimo: number;
  maximo: number;
}

const alternativasPorDificuldade: Record<NivelDificuldade, number> = {
  facil: 3,
  medio: 4,
  dificil: 5,
};

const tempoBasePorDificuldade: Record<NivelDificuldade, number> = {
  facil: 30,
  medio: 24,
  dificil: 18,
};

/**
 * Objetivo: retornar a faixa numérica adequada para idade, dificuldade e fase.
 * Parâmetros: faixaEtaria, nivel e fase definem a progressão pedagógica.
 * Retorno: intervalo recomendado para criação das contas.
 * Regra de negócio: a escala cresce de forma gradual para evitar saltos bruscos.
 */
const obterFaixaNumerica = (
  faixaEtaria: FaixaEtaria,
  nivel: NivelDificuldade,
  fase: number,
): FaixaNumerica => {
  const ajusteFase = Math.min(fase * 2, 12);

  if (faixaEtaria === '5-7') {
    return {
      minimo: 1,
      maximo: nivel === 'facil' ? 10 + ajusteFase : nivel === 'medio' ? 18 + ajusteFase : 24 + ajusteFase,
    };
  }

  if (faixaEtaria === '8-10') {
    return {
      minimo: 2,
      maximo: nivel === 'facil' ? 24 + ajusteFase : nivel === 'medio' ? 48 + ajusteFase : 72 + ajusteFase,
    };
  }

  return {
    minimo: 3,
    maximo: nivel === 'facil' ? 48 + ajusteFase : nivel === 'medio' ? 90 + ajusteFase : 144 + ajusteFase,
  };
};

/**
 * Objetivo: gerar alternativas plausíveis próximas à resposta correta.
 * Parâmetros: respostaCorreta, quantidade e faixaNumerica controlam as opções.
 * Retorno: lista de alternativas numéricas distintas.
 * Regra de negócio: as distrações mantêm proximidade pedagógica para reforçar raciocínio.
 */
const gerarAlternativasNumericas = (
  respostaCorreta: number,
  quantidade: number,
  faixaNumerica: FaixaNumerica,
): number[] => {
  const alternativas = new Set<number>([respostaCorreta]);

  while (alternativas.size < quantidade) {
    const variacao = gerarInteiroAleatorio(-8, 8);
    const alternativa = Math.max(faixaNumerica.minimo - 5, respostaCorreta + variacao);

    if (alternativa >= 0) {
      alternativas.add(alternativa);
    }
  }

  return embaralharLista(Array.from(alternativas));
};

/**
 * Objetivo: transformar valores numéricos em alternativas renderizáveis.
 * Parâmetros: valores e respostaCorreta definem a lista final de escolhas.
 * Retorno: alternativas com identificador, texto e marcação de correção.
 * Regra de negócio: apenas uma alternativa é marcada como correta.
 */
const criarAlternativas = (valores: number[], respostaCorreta: number): AlternativaResposta[] =>
  valores.map((valor) => ({
    id: gerarId(),
    texto: valor.toString(),
    correta: valor === respostaCorreta,
  }));

/**
 * Objetivo: calcular o tempo limite de uma pergunta considerando faixa etária.
 * Parâmetros: nivel, faixaEtaria e fase influenciam a velocidade do desafio.
 * Retorno: tempo em segundos.
 * Regra de negócio: crianças menores recebem mais tempo, especialmente no início.
 */
const calcularTempoLimite = (
  nivel: NivelDificuldade,
  faixaEtaria: FaixaEtaria,
  fase: number,
): number => {
  const base = tempoBasePorDificuldade[nivel];
  const bonusFaixa = faixaEtaria === '5-7' ? 8 : faixaEtaria === '8-10' ? 4 : 0;
  const ajusteFase = Math.min(fase - 1, 6);
  return Math.max(base + bonusFaixa - ajusteFase, 10);
};

/**
 * Objetivo: montar uma estrutura básica de pergunta com alternativas.
 * Parâmetros: dadosBase, resposta e faixaNumerica definem o conteúdo final da pergunta.
 * Retorno: pergunta completa pronta para o jogo.
 * Regra de negócio: o número de alternativas respeita a dificuldade configurada.
 */
const finalizarPergunta = (
  dadosBase: Omit<PerguntaMatematica, 'id' | 'alternativas' | 'respostaCorretaId'>,
  resposta: number,
  faixaNumerica: FaixaNumerica,
): PerguntaMatematica => {
  const alternativas = criarAlternativas(
    gerarAlternativasNumericas(resposta, alternativasPorDificuldade[dadosBase.nivel], faixaNumerica),
    resposta,
  );
  const respostaCorretaId = alternativas.find((alternativa) => alternativa.correta)?.id ?? alternativas[0].id;

  return {
    ...dadosBase,
    id: gerarId(),
    alternativas,
    respostaCorretaId,
  };
};

/**
 * Objetivo: criar a pergunta de soma.
 * Parâmetros: faixaEtaria, nivel e fase definem a progressão dos números.
 * Retorno: pergunta montada para o modo de soma.
 * Regra de negócio: a adição cresce sem ultrapassar a faixa pedagógica esperada.
 */
const gerarPerguntaSoma = (
  faixaEtaria: FaixaEtaria,
  nivel: NivelDificuldade,
  fase: number,
): PerguntaMatematica => {
  const faixa = obterFaixaNumerica(faixaEtaria, nivel, fase);
  const primeiroNumero = gerarInteiroAleatorio(faixa.minimo, faixa.maximo);
  const segundoNumero = gerarInteiroAleatorio(faixa.minimo, faixa.maximo);
  const resposta = primeiroNumero + segundoNumero;

  return finalizarPergunta(
    {
      assinatura: `soma-${primeiroNumero}-${segundoNumero}`,
      modo: 'soma',
      enunciado: `Quanto é ${primeiroNumero} + ${segundoNumero}?`,
      explicacao: `Somando ${primeiroNumero} com ${segundoNumero}, chegamos a ${resposta}.`,
      tempoLimiteSegundos: calcularTempoLimite(nivel, faixaEtaria, fase),
      fase,
      nivel,
    },
    resposta,
    { minimo: faixa.minimo, maximo: faixa.maximo * 2 },
  );
};

/**
 * Objetivo: criar a pergunta de subtração.
 * Parâmetros: faixaEtaria, nivel e fase definem a progressão dos números.
 * Retorno: pergunta montada para o modo de subtração.
 * Regra de negócio: para crianças menores, evita resultados negativos.
 */
const gerarPerguntaSubtracao = (
  faixaEtaria: FaixaEtaria,
  nivel: NivelDificuldade,
  fase: number,
): PerguntaMatematica => {
  const faixa = obterFaixaNumerica(faixaEtaria, nivel, fase);
  let primeiroNumero = gerarInteiroAleatorio(faixa.minimo + 2, faixa.maximo);
  let segundoNumero = gerarInteiroAleatorio(faixa.minimo, faixa.maximo - 1);

  if (faixaEtaria === '5-7' || nivel === 'facil') {
    if (segundoNumero > primeiroNumero) {
      [primeiroNumero, segundoNumero] = [segundoNumero, primeiroNumero];
    }
  }

  const resposta = primeiroNumero - segundoNumero;

  return finalizarPergunta(
    {
      assinatura: `subtracao-${primeiroNumero}-${segundoNumero}`,
      modo: 'subtracao',
      enunciado: `Quanto é ${primeiroNumero} - ${segundoNumero}?`,
      explicacao: `Se tirarmos ${segundoNumero} de ${primeiroNumero}, sobra ${resposta}.`,
      tempoLimiteSegundos: calcularTempoLimite(nivel, faixaEtaria, fase),
      fase,
      nivel,
    },
    resposta,
    faixa,
  );
};

/**
 * Objetivo: criar a pergunta de multiplicação.
 * Parâmetros: faixaEtaria, nivel e fase definem a progressão dos números.
 * Retorno: pergunta montada para o modo de multiplicação.
 * Regra de negócio: números menores são priorizados para facilitar memorização gradual.
 */
const gerarPerguntaMultiplicacao = (
  faixaEtaria: FaixaEtaria,
  nivel: NivelDificuldade,
  fase: number,
): PerguntaMatematica => {
  const limite = faixaEtaria === '5-7' ? 4 : faixaEtaria === '8-10' ? 8 : 12;
  const primeiroNumero = gerarInteiroAleatorio(2, Math.min(limite + fase, 12));
  const segundoNumero = gerarInteiroAleatorio(2, Math.min(limite, 12));
  const resposta = primeiroNumero * segundoNumero;

  return finalizarPergunta(
    {
      assinatura: `multiplicacao-${primeiroNumero}-${segundoNumero}`,
      modo: 'multiplicacao',
      enunciado: `Quanto é ${primeiroNumero} x ${segundoNumero}?`,
      explicacao: `${primeiroNumero} grupos de ${segundoNumero} formam ${resposta}.`,
      tempoLimiteSegundos: calcularTempoLimite(nivel, faixaEtaria, fase),
      fase,
      nivel,
    },
    resposta,
    { minimo: 0, maximo: 144 },
  );
};

/**
 * Objetivo: criar a pergunta de divisão.
 * Parâmetros: faixaEtaria, nivel e fase definem a progressão dos números.
 * Retorno: pergunta montada para o modo de divisão.
 * Regra de negócio: para níveis iniciais, prioriza divisões exatas e grupos inteiros.
 */
const gerarPerguntaDivisao = (
  faixaEtaria: FaixaEtaria,
  nivel: NivelDificuldade,
  fase: number,
): PerguntaMatematica => {
  const divisorMaximo = faixaEtaria === '5-7' ? 5 : faixaEtaria === '8-10' ? 9 : 12;
  const divisor = gerarInteiroAleatorio(2, Math.min(divisorMaximo, 12));
  const quociente = gerarInteiroAleatorio(
    2,
    faixaEtaria === '5-7' ? 8 + fase : faixaEtaria === '8-10' ? 10 + fase : 12 + fase,
  );
  const dividendo = divisor * quociente;

  return finalizarPergunta(
    {
      assinatura: `divisao-${dividendo}-${divisor}`,
      modo: 'divisao',
      enunciado: `Quanto é ${dividendo} ÷ ${divisor}?`,
      explicacao: `Se repartirmos ${dividendo} em grupos de ${divisor}, teremos ${quociente} grupos.`,
      tempoLimiteSegundos: calcularTempoLimite(nivel, faixaEtaria, fase),
      fase,
      nivel,
    },
    quociente,
    { minimo: 0, maximo: 24 },
  );
};

/**
 * Objetivo: criar a pergunta de comparação de números.
 * Parâmetros: faixaEtaria, nivel e fase definem a progressão dos números.
 * Retorno: pergunta montada para o modo de comparação.
 * Regra de negócio: alterna desafios de maior e menor para ampliar leitura numérica.
 */
const gerarPerguntaComparacao = (
  faixaEtaria: FaixaEtaria,
  nivel: NivelDificuldade,
  fase: number,
): PerguntaMatematica => {
  const faixa = obterFaixaNumerica(faixaEtaria, nivel, fase);
  const primeiroNumero = gerarInteiroAleatorio(faixa.minimo, faixa.maximo);
  let segundoNumero = gerarInteiroAleatorio(faixa.minimo, faixa.maximo);

  while (segundoNumero === primeiroNumero) {
    segundoNumero = gerarInteiroAleatorio(faixa.minimo, faixa.maximo);
  }

  const procurarMaior = Math.random() > 0.5;
  const resposta = procurarMaior ? Math.max(primeiroNumero, segundoNumero) : Math.min(primeiroNumero, segundoNumero);

  return finalizarPergunta(
    {
      assinatura: `comparacao-${primeiroNumero}-${segundoNumero}-${procurarMaior ? 'maior' : 'menor'}`,
      modo: 'comparacao',
      enunciado: `Qual número é ${procurarMaior ? 'maior' : 'menor'}: ${primeiroNumero} ou ${segundoNumero}?`,
      explicacao: `${resposta} é o número ${procurarMaior ? 'maior' : 'menor'} entre as duas opções.`,
      tempoLimiteSegundos: calcularTempoLimite(nivel, faixaEtaria, fase),
      fase,
      nivel,
    },
    resposta,
    faixa,
  );
};

/**
 * Objetivo: criar a pergunta de sequência numérica.
 * Parâmetros: faixaEtaria, nivel e fase definem a progressão dos números.
 * Retorno: pergunta montada para o modo de sequência.
 * Regra de negócio: usa padrões aritméticos simples e progressivos.
 */
const gerarPerguntaSequencia = (
  faixaEtaria: FaixaEtaria,
  nivel: NivelDificuldade,
  fase: number,
): PerguntaMatematica => {
  const passoMaximo = faixaEtaria === '5-7' ? 3 : faixaEtaria === '8-10' ? 6 : 9;
  const passo = gerarInteiroAleatorio(1, Math.min(passoMaximo, fase + 2));
  const inicio = gerarInteiroAleatorio(1, faixaEtaria === '5-7' ? 15 : 30);
  const termos = [inicio, inicio + passo, inicio + passo * 2, inicio + passo * 3];
  const indiceOculto = gerarInteiroAleatorio(1, 3);
  const resposta = termos[indiceOculto];
  const enunciado = termos
    .map((termo, indice) => (indice === indiceOculto ? '__' : termo.toString()))
    .join(', ');

  return finalizarPergunta(
    {
      assinatura: `sequencia-${inicio}-${passo}-${indiceOculto}`,
      modo: 'sequencia',
      enunciado: `Complete a sequência: ${enunciado}`,
      explicacao: `A sequência cresce de ${passo} em ${passo}, então o número que falta é ${resposta}.`,
      tempoLimiteSegundos: calcularTempoLimite(nivel, faixaEtaria, fase),
      fase,
      nivel,
    },
    resposta,
    { minimo: 0, maximo: 60 },
  );
};

/**
 * Objetivo: escolher um subtipo de pergunta para o desafio misto.
 * Parâmetros: fase e faixaEtaria ajudam a balancear variedade e maturidade pedagógica.
 * Retorno: modo de jogo derivado.
 * Regra de negócio: idades menores priorizam operações mais básicas.
 */
const escolherModoMisto = (fase: number, faixaEtaria: FaixaEtaria): CodigoModoJogo => {
  const modosIniciais: CodigoModoJogo[] = ['soma', 'subtracao', 'comparacao', 'sequencia'];
  const modosCompletos: CodigoModoJogo[] = [
    'soma',
    'subtracao',
    'multiplicacao',
    'divisao',
    'comparacao',
    'sequencia',
  ];

  if (faixaEtaria === '5-7' && fase < 3) {
    return escolherItemAleatorio(modosIniciais);
  }

  return escolherItemAleatorio(modosCompletos);
};

/**
 * Objetivo: gerar uma pergunta por modo escolhido.
 * Parâmetros: modo, faixaEtaria, nivel e fase definem a combinação pedagógica.
 * Retorno: pergunta pronta para resposta.
 * Regra de negócio: o modo misto delega para um modo interno adequado.
 */
const gerarPerguntaPorModo = (
  modo: CodigoModoJogo,
  faixaEtaria: FaixaEtaria,
  nivel: NivelDificuldade,
  fase: number,
): PerguntaMatematica => {
  switch (modo) {
    case 'soma':
      return gerarPerguntaSoma(faixaEtaria, nivel, fase);
    case 'subtracao':
      return gerarPerguntaSubtracao(faixaEtaria, nivel, fase);
    case 'multiplicacao':
      return gerarPerguntaMultiplicacao(faixaEtaria, nivel, fase);
    case 'divisao':
      return gerarPerguntaDivisao(faixaEtaria, nivel, fase);
    case 'comparacao':
      return gerarPerguntaComparacao(faixaEtaria, nivel, fase);
    case 'sequencia':
      return gerarPerguntaSequencia(faixaEtaria, nivel, fase);
    case 'misto':
      return gerarPerguntaPorModo(escolherModoMisto(fase, faixaEtaria), faixaEtaria, nivel, fase);
    default:
      return gerarPerguntaSoma(faixaEtaria, nivel, fase);
  }
};

/**
 * Objetivo: gerar uma nova pergunta evitando repetição recente.
 * Parâmetros: modo, faixaEtaria, nivel, fase e assinaturasRecentes controlam a geração.
 * Retorno: pergunta matemática pronta para o fluxo do jogo.
 * Regra de negócio: o gerador tenta até 12 vezes antes de aceitar repetição controlada.
 */
export const gerarPergunta = (
  modo: CodigoModoJogo,
  faixaEtaria: FaixaEtaria,
  nivel: NivelDificuldade,
  fase: number,
  assinaturasRecentes: string[] = [],
): PerguntaMatematica => {
  let tentativa = 0;
  let pergunta = gerarPerguntaPorModo(modo, faixaEtaria, nivel, fase);

  while (assinaturasRecentes.includes(pergunta.assinatura) && tentativa < 12) {
    pergunta = gerarPerguntaPorModo(modo, faixaEtaria, nivel, fase);
    tentativa += 1;
  }

  return pergunta;
};

/**
 * Objetivo: validar se a alternativa escolhida está correta.
 * Parâmetros: pergunta e alternativaSelecionadaId representam a resposta da criança.
 * Retorno: booleano indicando acerto ou erro.
 * Regra de negócio: a validação é centralizada para facilitar testes e manutenção.
 */
export const validarResposta = (
  pergunta: PerguntaMatematica,
  alternativaSelecionadaId: string,
): boolean => pergunta.respostaCorretaId === alternativaSelecionadaId;
