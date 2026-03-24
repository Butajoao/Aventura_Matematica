/**
 * Objetivo: renderizar o rodapé institucional da aplicação.
 * Parâmetros: nenhum.
 * Retorno: componente visual de rodapé.
 * Regra de negócio: mantém comunicação simples e orientada à educação.
 */
export const Rodape = () => (
  <footer className="border-t border-white/60 bg-white/70">
    <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-slate-500 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
      <p>Aventura Matemática foi criada para apoiar a prática gradual, divertida e acolhedora.</p>
      <p>Projeto pronto para execução local e deploy estático.</p>
    </div>
  </footer>
);
