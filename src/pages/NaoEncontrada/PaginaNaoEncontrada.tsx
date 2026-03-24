import { Link } from 'react-router-dom';
import { BotaoPrimario } from '@/components/comum/BotaoPrimario';
import { Cartao } from '@/components/comum/Cartao';

/**
 * Objetivo: informar que a rota acessada não existe.
 * Parâmetros: nenhum.
 * Retorno: página de erro 404 amigável.
 * Regra de negócio: sempre oferece um caminho simples de retorno ao início.
 */
export const PaginaNaoEncontrada = () => (
  <Cartao className="mx-auto max-w-2xl text-center">
    <p className="text-sm font-bold uppercase tracking-[0.3em] text-marca-azul">404</p>
    <h1 className="mt-4 font-display text-4xl font-bold text-marca-noite">Página não encontrada</h1>
    <p className="mt-4 text-sm text-slate-600">Vamos voltar para a rota principal e continuar a aventura matemática.</p>
    <div className="mt-6">
      <Link to="/">
        <BotaoPrimario>Voltar para o início</BotaoPrimario>
      </Link>
    </div>
  </Cartao>
);
