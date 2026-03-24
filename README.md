# Aventura Matemática

Aplicação web educativa para crianças de até 12 anos com foco em prática progressiva de matemática, feedback acolhedor, ranking local, conquistas e acompanhamento por responsáveis ou professores.

## Visão geral

O projeto foi construído como uma SPA com React, TypeScript e Vite. A solução funciona totalmente no navegador, persiste dados com `localStorage`, possui navegação por rotas, regras pedagógicas para geração dinâmica de perguntas e testes automatizados para os principais fluxos.

## Objetivo pedagógico

O jogo foi desenhado para:

- praticar adição, subtração, multiplicação, divisão, comparação de números e sequências
- adaptar a complexidade à faixa etária e à dificuldade escolhida
- oferecer aprendizado progressivo sem frustração excessiva
- apoiar crianças, famílias e educadores com dados claros de evolução

## Funcionalidades

- tela inicial com atalhos principais
- cadastro simples de jogador com faixa etária
- troca de jogador ativo
- seleção de modo e dificuldade
- sete modos de jogo
- perguntas dinâmicas e controladas pedagogicamente
- fases progressivas com tempo e vidas
- sistema de pontuação com bônus de rapidez e sequência
- feedback educativo após cada resposta
- conquistas locais
- ranking local por jogador
- painel de progresso por jogador
- área de responsáveis e professores
- configurações de sons, animações, tema visual e redefinição local
- responsividade para desktop, tablet e mobile
- testes unitários e de fluxo básico

## Stack utilizada

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Zustand
- localStorage
- Vitest
- Testing Library
- ESLint
- Prettier
- clsx
- lucide-react

## Arquitetura do projeto

O projeto foi separado em camadas para manter clareza e baixo acoplamento:

- `pages/`: composições por rota
- `components/`: elementos reutilizáveis de UI
- `services/`: regras de negócio puras ou quase puras
- `hooks/`: orquestração de comportamento de tela e sessão
- `lib/`: loja global com Zustand
- `types/`: contratos tipados do domínio
- `utils/`: auxiliares puros
- `data/`: catálogos, constantes e metadados

### Fluxo principal

1. O app inicializa a loja a partir do `localStorage`.
2. O usuário cria ou seleciona um jogador.
3. O usuário escolhe modo e dificuldade.
4. A página de jogo cria uma sessão com `useSessaoJogo`.
5. A sessão usa `motorPerguntas.ts` para gerar perguntas pedagógicas.
6. Cada resposta usa `calculadoraPontuacao.ts` para atualizar score.
7. Ao final, `lojaAplicacao.ts` consolida estatísticas, ranking e conquistas.

## Estrutura de pastas

```text
/
├── public/
│   ├── favicon.svg
│   ├── imagens/
│   └── sons/
├── src/
│   ├── assets/
│   │   ├── icones/
│   │   └── imagens/
│   ├── components/
│   │   ├── comum/
│   │   ├── jogo/
│   │   ├── layout/
│   │   ├── progresso/
│   │   ├── ranking/
│   │   └── responsaveis/
│   ├── contexts/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   │   ├── CadastroJogador/
│   │   ├── Configuracoes/
│   │   ├── Inicio/
│   │   ├── Jogo/
│   │   ├── NaoEncontrada/
│   │   ├── Ranking/
│   │   ├── Responsaveis/
│   │   └── SelecaoModo/
│   ├── routes/
│   ├── services/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tests/
├── .eslintignore
├── .eslintrc.cjs
├── .gitignore
├── .prettierignore
├── .prettierrc
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.cjs
├── README.md
├── tailwind.config.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Decisões técnicas

### Estado global

Foi escolhido `Zustand` para simplificar:

- jogador ativo
- configurações
- histórico de partidas
- ranking
- persistência local

Essa escolha reduz boilerplate comparado ao uso de múltiplos contextos.

### Persistência

Toda a persistência foi centralizada em `src/services/armazenamentoLocal.ts`.

Benefícios:

- leitura e escrita consistentes
- fallback seguro em caso de JSON inválido
- redefinição simples de progresso

### Geração pedagógica de perguntas

As perguntas ficam em `src/services/motorPerguntas.ts`.

Regras implementadas:

- subtração fácil evita negativos para faixa inicial
- divisão gera resultados exatos
- faixa numérica cresce por idade, dificuldade e fase
- desafio misto escolhe modos internos coerentes
- sequências usam progressões aritméticas simples
- alternativas são plausíveis e embaralhadas
- repetição recente é limitada por assinatura da pergunta

### Sessão de jogo

`src/hooks/useSessaoJogo.ts` controla:

- pergunta atual
- timer
- vidas
- score
- sequência
- feedback
- finalização da partida

Isso mantém a regra de jogo fora da camada visual.

### Área de responsáveis

As leituras pedagógicas foram centralizadas em `src/utils/estatisticas.ts`, gerando:

- precisão percentual
- modo favorito
- pontos fortes
- pontos a praticar
- evolução por modo

## Regras de negócio

- cada partida possui 8 fases
- cada partida começa com 3 vidas
- dificuldade afeta tempo, número de alternativas e pontuação-base
- erros geram penalidade leve
- acertos geram bônus por rapidez e sequência
- conquistas são derivadas do histórico real da partida
- ranking é recalculado a partir das estatísticas consolidadas
- o progresso é sempre salvo localmente após alterações relevantes

## Acessibilidade aplicada

- labels explícitas em inputs
- foco visível com `focus-visible`
- botões com textos claros
- semântica de navegação e estrutura principal
- componentes interativos com bom tamanho de clique
- feedback textual além de cores

## Instalação

### Pré-requisitos

- Node.js 20+
- npm 10+

### Passos

```bash
npm install
```

## Execução em desenvolvimento

```bash
npm run dev
```

Abra o endereço exibido pelo Vite no navegador.

## Build de produção

```bash
npm run build
```

Os arquivos gerados ficam em `dist/`.

## Preview local da build

```bash
npm run preview
```

## Testes

```bash
npm run test
```

## Lint

```bash
npm run lint
```

## Formatação

```bash
npm run format
```

## Scripts disponíveis

- `npm run dev`: sobe o ambiente de desenvolvimento
- `npm run build`: valida TypeScript e gera build de produção
- `npm run preview`: executa preview local da build
- `npm run test`: executa a suíte de testes
- `npm run test:watch`: roda testes em modo observação
- `npm run lint`: valida padrão de código
- `npm run format`: aplica formatação com Prettier

## Como fazer deploy

O projeto é estático após o build, então pode ser publicado em:

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages
- servidor estático com Nginx

### Exemplo geral

1. executar `npm run build`
2. publicar o conteúdo da pasta `dist`
3. configurar fallback SPA para `index.html`

## Como personalizar conteúdo

### Modos e conquistas

Edite:

- `src/data/modos.ts`

### Regras pedagógicas e perguntas

Edite:

- `src/services/motorPerguntas.ts`
- `src/services/calculadoraPontuacao.ts`

### Métricas e leitura para responsáveis

Edite:

- `src/utils/estatisticas.ts`

### Aparência visual

Edite:

- `tailwind.config.ts`
- `src/index.css`
- componentes em `src/components/`

## Expansões futuras possíveis

- sincronização em nuvem
- login de responsáveis
- múltiplos rankings por turma
- exportação de relatórios
- novos minijogos de lógica
- áudio narrado por etapa

## Checklist de qualidade

- [x] React + TypeScript + Vite
- [x] Tailwind CSS
- [x] React Router
- [x] Zustand
- [x] localStorage
- [x] testes com Vitest
- [x] ESLint
- [x] Prettier
- [x] geração dinâmica de perguntas
- [x] ranking local
- [x] painel de progresso
- [x] área para responsáveis
- [x] responsividade
- [x] acessibilidade básica real
- [x] build validado
- [x] lint validado

## Seção reservada para screenshots

Você pode adicionar capturas em:

- `public/imagens/home.png`
- `public/imagens/jogo.png`
- `public/imagens/ranking.png`

## Licença

Uso educacional e demonstrativo. Ajuste para a licença desejada antes de publicação comercial.

## Autor técnico

Projeto arquitetado e implementado por um agente de engenharia full stack com foco em produto educacional, acessibilidade, qualidade e manutenção.
