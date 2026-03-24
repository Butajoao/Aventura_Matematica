import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BotaoPrimario } from '@/components/comum/BotaoPrimario';
import { Cartao } from '@/components/comum/Cartao';
import { SeletorFaixaEtaria } from '@/components/jogo/SeletorFaixaEtaria';
import { useDadosAplicacao } from '@/hooks/useDadosAplicacao';
import { usarLojaAplicacao } from '@/lib/lojaAplicacao';
import { FaixaEtaria } from '@/types/modelos';
import { formatarFaixaEtaria } from '@/utils/formatadores';

/**
 * Objetivo: permitir cadastro e troca simples de jogador.
 * Parâmetros: nenhum.
 * Retorno: página de cadastro e seleção de perfis.
 * Regra de negócio: o nome precisa ser informado antes de prosseguir.
 */
export const PaginaCadastroJogador = () => {
  const navigate = useNavigate();
  const cadastrarJogador = usarLojaAplicacao((estado) => estado.cadastrarJogador);
  const trocarJogadorAtivo = usarLojaAplicacao((estado) => estado.trocarJogadorAtivo);
  const { jogadores, jogadorAtivo } = useDadosAplicacao();
  const [nome, definirNome] = useState('');
  const [faixaEtaria, definirFaixaEtaria] = useState<FaixaEtaria>('5-7');
  const [erroFormulario, definirErroFormulario] = useState('');

  /**
   * Objetivo: cadastrar um novo jogador e navegar para seleção de modo.
   * Parâmetros: evento representa o envio do formulário.
   * Retorno: nenhum.
   * Regra de negócio: nomes vazios ou muito curtos não são aceitos.
   */
  const aoEnviar = (evento: FormEvent<HTMLFormElement>): void => {
    evento.preventDefault();

    if (nome.trim().length < 2) {
      definirErroFormulario('Digite um nome com pelo menos 2 letras.');
      return;
    }

    cadastrarJogador(nome, faixaEtaria);
    navigate('/modos');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr,0.9fr]">
      <Cartao>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-marca-azul">Cadastro simples</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-marca-noite">Quem vai jogar agora?</h1>
        <p className="mt-3 text-sm text-slate-600">Crie um perfil para salvar progresso, ranking, conquistas e relatórios.</p>
        <form className="mt-6 space-y-6" onSubmit={aoEnviar}>
          <div>
            <label htmlFor="nome-jogador" className="mb-2 block text-sm font-semibold text-slate-700">
              Nome da criança
            </label>
            <input
              id="nome-jogador"
              value={nome}
              onChange={(evento) => {
                definirNome(evento.target.value);
                definirErroFormulario('');
              }}
              className="w-full rounded-2xl border border-[#CFE4F8] px-4 py-3 text-base text-marca-noite focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6D9FF]"
              placeholder="Ex.: Ana"
            />
            {erroFormulario ? <p className="mt-2 text-sm font-semibold text-[#D96C40]">{erroFormulario}</p> : null}
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">Faixa etária</p>
            <SeletorFaixaEtaria valor={faixaEtaria} aoAlterar={definirFaixaEtaria} />
          </div>
          <div className="flex flex-wrap gap-3">
            <BotaoPrimario type="submit">Salvar e continuar</BotaoPrimario>
            <BotaoPrimario type="button" variante="secundaria" onClick={() => navigate('/modos')}>
              Pular para seleção
            </BotaoPrimario>
          </div>
        </form>
      </Cartao>

      <Cartao className="bg-[linear-gradient(180deg,_#F4FAFF_0%,_#FFFFFF_100%)]">
        <h2 className="font-display text-2xl font-bold text-marca-noite">Trocar de jogador</h2>
        <p className="mt-2 text-sm text-slate-600">Escolha um perfil já salvo no dispositivo.</p>
        <div className="mt-5 space-y-3">
          {jogadores.length === 0 ? (
            <p className="rounded-3xl bg-[#FFF8E8] p-4 text-sm text-slate-600">Nenhum perfil salvo ainda.</p>
          ) : (
            jogadores.map((jogador) => (
              <button
                key={jogador.id}
                type="button"
                onClick={() => {
                  trocarJogadorAtivo(jogador.id);
                  navigate('/modos');
                }}
                className={`w-full rounded-3xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6D9FF] ${
                  jogadorAtivo?.id === jogador.id ? 'border-marca-azul bg-[#EAF5FF]' : 'border-[#E8F1F9] bg-white hover:bg-[#F8FBFF]'
                }`}
              >
                <p className="font-display text-xl font-bold text-marca-noite">{jogador.nome}</p>
                <p className="mt-1 text-sm text-slate-600">{formatarFaixaEtaria(jogador.faixaEtaria)}</p>
              </button>
            ))
          )}
        </div>
      </Cartao>
    </div>
  );
};
