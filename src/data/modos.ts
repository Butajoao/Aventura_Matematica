import { Conquista, ConfiguracaoJogo, ModoJogo } from '@/types/modelos';

export const configuracaoPadrao: ConfiguracaoJogo = {
  sonsAtivos: true,
  animacoesAtivas: true,
  temaVisual: 'oceano',
  volume: 70,
};

export const modosDeJogo: ModoJogo[] = [
  {
    codigo: 'soma',
    titulo: 'Soma Divertida',
    descricao: 'Some números e descubra respostas com rapidez e confiança.',
    icone: '➕',
    corDestaque: 'bg-[#E8F3FF] border-[#8FC3FF]',
    habilidades: ['adição', 'cálculo mental', 'atenção'],
  },
  {
    codigo: 'subtracao',
    titulo: 'Subtração Esperta',
    descricao: 'Treine diferenças e compare quantidades de forma amigável.',
    icone: '➖',
    corDestaque: 'bg-[#FFF2E8] border-[#FFBE8C]',
    habilidades: ['subtração', 'comparação', 'raciocínio'],
  },
  {
    codigo: 'multiplicacao',
    titulo: 'Multiplicação Ninja',
    descricao: 'Use padrões e tabuadas para ganhar velocidade.',
    icone: '✖️',
    corDestaque: 'bg-[#EFFFF4] border-[#8FE3A7]',
    habilidades: ['multiplicação', 'memorização', 'padrões'],
  },
  {
    codigo: 'divisao',
    titulo: 'Divisão em Ação',
    descricao: 'Descubra repartições exatas e pense em grupos.',
    icone: '➗',
    corDestaque: 'bg-[#F7EEFF] border-[#C7A5FF]',
    habilidades: ['divisão', 'proporção', 'lógica'],
  },
  {
    codigo: 'comparacao',
    titulo: 'Comparar Números',
    descricao: 'Encontre o maior, o menor ou o valor correto em segundos.',
    icone: '🔍',
    corDestaque: 'bg-[#FFFBE7] border-[#F8D96A]',
    habilidades: ['comparação', 'ordenação', 'atenção'],
  },
  {
    codigo: 'sequencia',
    titulo: 'Sequência Numérica',
    descricao: 'Complete padrões com passos que fazem sentido.',
    icone: '🧩',
    corDestaque: 'bg-[#ECFFF8] border-[#89E0BF]',
    habilidades: ['sequências', 'padrões', 'raciocínio lógico'],
  },
  {
    codigo: 'misto',
    titulo: 'Desafio Misto',
    descricao: 'Misture operações e enfrente fases progressivas.',
    icone: '⭐',
    corDestaque: 'bg-[#EEF3FF] border-[#A6B8FF]',
    habilidades: ['combinação', 'agilidade', 'estratégia'],
  },
];

export const conquistasDisponiveis: Conquista[] = [
  {
    codigo: 'primeira-vitoria',
    titulo: 'Primeira vitória',
    descricao: 'Concluiu uma partida com sucesso.',
    icone: '🏅',
  },
  {
    codigo: 'cinco-acertos',
    titulo: '5 acertos seguidos',
    descricao: 'Manteve uma ótima sequência de acertos.',
    icone: '🔥',
  },
  {
    codigo: 'mestre-soma',
    titulo: 'Mestre da Soma',
    descricao: 'Fez uma grande pontuação no modo Soma Divertida.',
    icone: '🌟',
  },
  {
    codigo: 'rei-multiplicacao',
    titulo: 'Rei da Multiplicação',
    descricao: 'Brilhou nas tabuadas e multiplicações rápidas.',
    icone: '👑',
  },
  {
    codigo: 'genio-numeros',
    titulo: 'Gênio dos Números',
    descricao: 'Atingiu excelente precisão em várias partidas.',
    icone: '🧠',
  },
  {
    codigo: 'velocista',
    titulo: 'Velocista Matemático',
    descricao: 'Respondeu com rapidez e precisão.',
    icone: '⚡',
  },
];

export const descricoesFaixaEtaria = {
  '5-7': 'Contas simples, apoio visual e tempo mais gentil.',
  '8-10': 'Operações variadas, padrões e mais desafios por fase.',
  '11-12': 'Mais velocidade, números maiores e estratégia combinada.',
} as const;
