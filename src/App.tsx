import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { EstadoErro } from '@/components/comum/EstadoErro';
import { RotasAplicacao } from '@/routes/RotasAplicacao';
import { usarLojaAplicacao } from '@/lib/lojaAplicacao';

/**
 * Objetivo: inicializar a aplicação e expor as rotas principais.
 * Parâmetros: nenhum.
 * Retorno: componente raiz do aplicativo.
 * Regra de negócio: a inicialização do estado acontece uma única vez por carga da página.
 */
const App = () => {
  const inicializar = usarLojaAplicacao((estado) => estado.inicializar);
  const inicializado = usarLojaAplicacao((estado) => estado.inicializado);
  const erroInicializacao = usarLojaAplicacao((estado) => estado.erroInicializacao);
  const configuracao = usarLojaAplicacao((estado) => estado.configuracao);

  useEffect(() => {
    inicializar();
  }, [inicializar]);

  useEffect(() => {
    document.body.dataset.tema = configuracao.temaVisual;
    document.body.dataset.animacoes = configuracao.animacoesAtivas ? 'ativas' : 'desligadas';
  }, [configuracao.animacoesAtivas, configuracao.temaVisual]);

  if (!inicializado) {
    return <div className="flex min-h-screen items-center justify-center font-semibold text-slate-600">Carregando aventura...</div>;
  }

  if (erroInicializacao) {
    return (
      <div className="p-6">
        <EstadoErro titulo="Não conseguimos carregar seus dados" descricao={erroInicializacao} aoTentarNovamente={inicializar} />
      </div>
    );
  }

  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      <RotasAplicacao />
    </BrowserRouter>
  );
};

export default App;
