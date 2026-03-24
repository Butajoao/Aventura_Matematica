import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { PaginaCadastroJogador } from '@/pages/CadastroJogador/PaginaCadastroJogador';
import { usarLojaAplicacao } from '@/lib/lojaAplicacao';

describe('fluxo básico de cadastro', () => {
  test('permite cadastrar um jogador com nome e faixa etária', async () => {
    const usuario = userEvent.setup();

    render(
      <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
        <PaginaCadastroJogador />
      </BrowserRouter>,
    );

    await usuario.type(screen.getByLabelText('Nome da criança'), 'Lia');
    await usuario.click(screen.getByRole('button', { name: 'Salvar e continuar' }));

    const estado = usarLojaAplicacao.getState();

    expect(estado.jogadores).toHaveLength(1);
    expect(estado.jogadores[0].nome).toBe('Lia');
  });
});
