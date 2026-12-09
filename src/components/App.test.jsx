import React from 'react';
import { render, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';
import youtube from '../apis/youtube';

vi.mock('../apis/youtube', () => ({
  default: {
    get: vi.fn(() => Promise.resolve({ data: { items: [] } })),
  },
}));

test('renders video search and loading state', async () => {
  const { getByText } = render(<App />);
  expect(getByText(/Video Search/i)).toBeInTheDocument();
  expect(getByText(/loading\.\./i)).toBeInTheDocument();
  await waitFor(() => expect(youtube.get).toHaveBeenCalledWith('/search', { params: { q: 'rugby' } }));
});
