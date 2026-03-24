import { Route, Routes } from 'react-router-dom';
import { LayoutPadrao } from '@/components/layout/LayoutPadrao';
import { PaginaCadastroJogador } from '@/pages/CadastroJogador/PaginaCadastroJogador';
import { PaginaConfiguracoes } from '@/pages/Configuracoes/PaginaConfiguracoes';
import { PaginaInicio } from '@/pages/Inicio/PaginaInicio';
import { PaginaJogo } from '@/pages/Jogo/PaginaJogo';
import { PaginaNaoEncontrada } from '@/pages/NaoEncontrada/PaginaNaoEncontrada';
import { PaginaRanking } from '@/pages/Ranking/PaginaRanking';
import { PaginaResponsaveis } from '@/pages/Responsaveis/PaginaResponsaveis';
import { PaginaSelecaoModo } from '@/pages/SelecaoModo/PaginaSelecaoModo';

/**
 * Objetivo: definir as rotas principais da aplicação.
 * Parâmetros: nenhum.
 * Retorno: árvore de rotas do React Router.
 * Regra de negócio: todas as páginas compartilham o mesmo layout padrão.
 */
export const RotasAplicacao = () => (
  <LayoutPadrao>
    <Routes>
      <Route path="/" element={<PaginaInicio />} />
      <Route path="/cadastro-jogador" element={<PaginaCadastroJogador />} />
      <Route path="/modos" element={<PaginaSelecaoModo />} />
      <Route path="/jogo" element={<PaginaJogo />} />
      <Route path="/ranking" element={<PaginaRanking />} />
      <Route path="/configuracoes" element={<PaginaConfiguracoes />} />
      <Route path="/responsaveis" element={<PaginaResponsaveis />} />
      <Route path="*" element={<PaginaNaoEncontrada />} />
    </Routes>
  </LayoutPadrao>
);
