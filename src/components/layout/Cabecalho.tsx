import { Link, NavLink } from 'react-router-dom';
import { Medal, Settings, UserRound } from 'lucide-react';
import { useDadosAplicacao } from '@/hooks/useDadosAplicacao';

/**
 * Objetivo: renderizar o cabeçalho principal da aplicação.
 * Parâmetros: nenhum.
 * Retorno: barra de navegação responsiva.
 * Regra de negócio: a identificação do jogador ativo aparece sempre que disponível.
 */
export const Cabecalho = () => {
  const { jogadorAtivo } = useDadosAplicacao();

  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-marca-azul to-marca-turquesa text-2xl text-white shadow-ludico">
            ∑
          </div>
          <div>
            <p className="font-display text-lg font-bold text-marca-noite">Aventura Matemática</p>
            <p className="text-xs text-slate-500">Aprender brincando, crescer resolvendo.</p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700">
          {[
            { to: '/modos', label: 'Jogar' },
            { to: '/ranking', label: 'Ranking', icone: <Medal size={16} /> },
            { to: '/responsaveis', label: 'Responsáveis', icone: <UserRound size={16} /> },
            { to: '/configuracoes', label: 'Configurações', icone: <Settings size={16} /> },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 transition ${
                  isActive ? 'bg-[#EAF5FF] text-marca-azul' : 'hover:bg-[#F7FAFC]'
                }`
              }
            >
              <span className="flex items-center gap-2">
                {item.icone}
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        <div className="rounded-full bg-[#F4FAFF] px-4 py-2 text-sm text-slate-700">
          <span className="font-semibold text-marca-noite">Jogador:</span>{' '}
          {jogadorAtivo ? jogadorAtivo.nome : 'nenhum selecionado'}
        </div>
      </div>
    </header>
  );
};
