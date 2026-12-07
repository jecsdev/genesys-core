import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the sign-in screen', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Bienvenido' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Iniciar Sesión' })).toBeInTheDocument();
});
