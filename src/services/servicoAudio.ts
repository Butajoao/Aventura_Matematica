import { ConfiguracaoJogo } from '@/types/modelos';

/**
 * Objetivo: reproduzir um som opcional sem quebrar quando o arquivo não existir.
 * Parâmetros: caminhoArquivo informa o som e configuracao define permissões do usuário.
 * Retorno: promessa concluída após tentativa de reprodução.
 * Regra de negócio: sons respeitam o volume e a preferência de configuração.
 */
export const reproduzirSom = async (
  caminhoArquivo: string,
  configuracao: ConfiguracaoJogo,
): Promise<void> => {
  if (!configuracao.sonsAtivos) {
    return;
  }

  try {
    const audio = new Audio(caminhoArquivo);
    audio.volume = configuracao.volume / 100;
    await audio.play();
  } catch (erro) {
    console.warn('Som não pôde ser reproduzido, seguindo sem áudio.', erro);
  }
};
