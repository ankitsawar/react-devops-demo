import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('App', () => {
  it('renders the initial counter', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: /count is 0/i })).toBeInTheDocument();
  });

  it('increments the counter on click', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: /count is 0/i }));

    expect(screen.getByRole('button', { name: /count is 1/i })).toBeInTheDocument();
  });
});
