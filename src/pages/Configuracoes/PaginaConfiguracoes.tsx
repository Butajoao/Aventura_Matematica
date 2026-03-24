import { ChangeEvent } from 'react';
import { BotaoPrimario } from '@/components/comum/BotaoPrimario';
import { Cartao } from '@/components/comum/Cartao';
import { usarLojaAplicacao } from '@/lib/lojaAplicacao';
import { TemaVisual } from '@/types/modelos';
import { formatarTema } from '@/utils/formatadores';

/**
 * Objetivo: permitir ajuste das preferências do jogo.
 * Parâmetros: nenhum.
 * Retorno: página de configurações da aplicação.
 * Regra de negócio: toda alteração é salva imediatamente no armazenamento local.
 */
export const PaginaConfiguracoes = () => {
  const configuracao = usarLojaAplicacao((estado) => estado.configuracao);
  const atualizarConfiguracao = usarLojaAplicacao((estado) => estado.atualizarConfiguracao);
  const redefinirProgresso = usarLojaAplicacao((estado) => estado.redefinirProgresso);

  /**
   * Objetivo: atualizar o volume configurado do jogo.
   * Parâmetros: evento representa a alteração do controle deslizante.
   * Retorno: nenhum.
   * Regra de negócio: o valor é persistido como inteiro entre 0 e 100.
   */
  const aoAlterarVolume = (evento: ChangeEvent<HTMLInputElement>): void => {
    atualizarConfiguracao({ volume: Number(evento.target.value) });
  };

  return (
    <div className="space-y-6">
      <Cartao className="bg-[linear-gradient(135deg,_#EAF5FF,_#FFFFFF)]">
        <h1 className="font-display text-3xl font-bold text-marca-noite">Configurações do jogo</h1>
        <p className="mt-3 text-sm text-slate-600">Personalize sons, animações, tema visual e gerenciamento do progresso local.</p>
      </Cartao>

      <div className="grid gap-6 lg:grid-cols-2">
        <Cartao className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-marca-noite">Sons</h2>
              <p className="text-sm text-slate-600">Arquitetura pronta e opcional, mesmo sem arquivos de áudio.</p>
            </div>
            <input
              aria-label="Ativar sons"
              type="checkbox"
              checked={configuracao.sonsAtivos}
              onChange={(evento) => atualizarConfiguracao({ sonsAtivos: evento.target.checked })}
              className="h-6 w-6 rounded border-[#B7D7F8] text-marca-azul focus:ring-[#A6D9FF]"
            />
          </div>

          <div>
            <label htmlFor="volume" className="block text-sm font-semibold text-slate-700">
              Volume
            </label>
            <input
              id="volume"
              type="range"
              min="0"
              max="100"
              value={configuracao.volume}
              onChange={aoAlterarVolume}
              className="mt-3 w-full accent-marca-azul"
            />
            <p className="mt-2 text-sm text-slate-600">{configuracao.volume}%</p>
          </div>
        </Cartao>

        <Cartao className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-marca-noite">Animações suaves</h2>
              <p className="text-sm text-slate-600">Reduza movimentos se preferir uma experiência mais estática.</p>
            </div>
            <input
              aria-label="Ativar animações"
              type="checkbox"
              checked={configuracao.animacoesAtivas}
              onChange={(evento) => atualizarConfiguracao({ animacoesAtivas: evento.target.checked })}
              className="h-6 w-6 rounded border-[#B7D7F8] text-marca-azul focus:ring-[#A6D9FF]"
            />
          </div>

          <div>
            <p className="block text-sm font-semibold text-slate-700">Tema visual</p>
            <div className="mt-3 grid gap-3">
              {(['oceano', 'floresta', 'ceu'] as TemaVisual[]).map((tema) => (
                <button
                  key={tema}
                  type="button"
                  onClick={() => atualizarConfiguracao({ temaVisual: tema })}
                  className={`rounded-3xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6D9FF] ${
                    configuracao.temaVisual === tema ? 'border-marca-azul bg-[#EAF5FF]' : 'border-[#E8F1F9] bg-white hover:bg-[#F8FBFF]'
                  }`}
                >
                  <p className="font-semibold text-marca-noite">{formatarTema(tema)}</p>
                </button>
              ))}
            </div>
          </div>
        </Cartao>
      </div>

      <Cartao className="border-[#FFD1C4] bg-[#FFF9F5]">
        <h2 className="font-display text-2xl font-bold text-marca-noite">Redefinir progresso</h2>
        <p className="mt-3 text-sm text-slate-600">Limpa jogadores, ranking, partidas, conquistas e configurações salvas neste dispositivo.</p>
        <div className="mt-5">
          <BotaoPrimario variante="suave" onClick={redefinirProgresso}>
            Redefinir dados locais
          </BotaoPrimario>
        </div>
      </Cartao>
    </div>
  );
};
