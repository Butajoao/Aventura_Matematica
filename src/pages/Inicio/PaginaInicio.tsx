import { Link } from 'react-router-dom';
import { BookOpen, Medal, PlayCircle, Settings, UserRound } from 'lucide-react';
import { BotaoPrimario } from '@/components/comum/BotaoPrimario';
import { Cartao } from '@/components/comum/Cartao';

/**
 * Objetivo: apresentar a tela inicial do jogo com navegação principal.
 * Parâmetros: nenhum.
 * Retorno: página inicial lúdica e objetiva.
 * Regra de negócio: as ações principais ficam visíveis já na primeira dobra.
 */
export const PaginaInicio = () => (
  <div className="space-y-8">
    <section className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
      <Cartao className="relative overflow-hidden bg-[linear-gradient(135deg,_rgba(28,109,208,0.95),_rgba(50,198,183,0.85))] p-8 text-white">
        <div className="absolute inset-0 bg-estrelas opacity-40" />
        <div className="relative">
          <p className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-white/90">
            Jogo educativo infantil
          </p>
          <h1 className="mt-5 max-w-xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Aventura Matemática para aprender com leveza e diversão.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-white/90 sm:text-lg">
            Explore desafios de soma, subtração, multiplicação, divisão, comparação e sequências com fases progressivas, medalhas e acompanhamento do desempenho.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/cadastro-jogador">
              <BotaoPrimario className="bg-white text-marca-azul hover:bg-[#EAF5FF]">Jogar</BotaoPrimario>
            </Link>
            <a href="#como-funciona">
              <BotaoPrimario variante="suave">Como funciona</BotaoPrimario>
            </a>
          </div>
        </div>
      </Cartao>

      <Cartao className="bg-[linear-gradient(180deg,_#FFF7DE_0%,_#FFFFFF_100%)] p-6">
        <h2 className="font-display text-2xl font-bold text-marca-noite">Acesso rápido</h2>
        <div className="mt-5 grid gap-3">
          {[
            { to: '/cadastro-jogador', label: 'Jogar', icone: <PlayCircle /> },
            { to: '/ranking', label: 'Ranking', icone: <Medal /> },
            { to: '/configuracoes', label: 'Configurações', icone: <Settings /> },
            { to: '/responsaveis', label: 'Responsáveis / Professores', icone: <UserRound /> },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="rounded-3xl border border-white bg-white/80 p-4 transition hover:border-[#B7D7F8] hover:bg-[#F8FBFF]">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[#EAF5FF] p-3 text-marca-azul">{item.icone}</div>
                <span className="font-semibold text-marca-noite">{item.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </Cartao>
    </section>

    <section id="como-funciona" className="grid gap-6 md:grid-cols-3">
      {[
        {
          titulo: 'Aprendizado progressivo',
          descricao: 'A dificuldade cresce aos poucos conforme a faixa etária, o modo e a fase escolhidos.',
        },
        {
          titulo: 'Feedback acolhedor',
          descricao: 'Cada resposta mostra explicação simples, pontuação e incentivo para continuar.',
        },
        {
          titulo: 'Acompanhamento real',
          descricao: 'Pais e professores acompanham acertos, erros, precisão, conquistas e modos favoritos.',
        },
      ].map((item) => (
        <Cartao key={item.titulo}>
          <div className="inline-flex rounded-2xl bg-[#F3F9FF] p-3 text-marca-azul">
            <BookOpen />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-marca-noite">{item.titulo}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{item.descricao}</p>
        </Cartao>
      ))}
    </section>
  </div>
);
