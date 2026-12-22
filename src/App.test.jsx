import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App';

test('renders the home page', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole('link', { name: /contact me/i })).toBeInTheDocument();
});

test('renders the work page', () => {
  render(
    <MemoryRouter initialEntries={['/work']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText('React Movie App')).toBeInTheDocument();
});

test('opens the resume popup from #resume', () => {
  render(
    <MemoryRouter initialEntries={['/about#resume']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole('dialog', { name: /xa thao/i })).toBeInTheDocument();
  expect(screen.getByText('Midwest Veterinary Supply', { exact: false })).toBeInTheDocument();
});
