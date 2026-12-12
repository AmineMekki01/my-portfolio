import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders in English and switches to French', () => {
  localStorage.setItem('lang', 'en');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('agentic applications');
  fireEvent.click(screen.getByRole('button', { name: 'Voir en français' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('applications agentiques');
  expect(document.documentElement.lang).toBe('fr');
});
