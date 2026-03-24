import type { Config } from 'tailwindcss';

const configuracao: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        marca: {
          azul: '#1C6DD0',
          turquesa: '#32C6B7',
          amarelo: '#FFC857',
          coral: '#FF7F66',
          creme: '#FFF9EE',
          noite: '#11324D',
        },
      },
      boxShadow: {
        ludico: '0 14px 32px rgba(17, 50, 77, 0.12)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        estrelas:
          'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.45) 0 2px, transparent 2px), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.4) 0 2px, transparent 2px), radial-gradient(circle at 60% 70%, rgba(255,255,255,0.3) 0 2px, transparent 2px)',
      },
      fontFamily: {
        display: ['Trebuchet MS', 'Verdana', 'sans-serif'],
        corpo: ['Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default configuracao;
