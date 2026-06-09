import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App'; // Correct import path

beforeEach(() => {
  render(<App />);
});

test('renders "OgiEats" in the header', () => {
  // Use .toBeInTheDocument() to check for the header text
  const headerElement = screen.getByRole('heading', { name: /OgiEats/i });
  expect(headerElement).toBeInTheDocument();
});

test('renders parfaits grid', () => {
  // Example: Check if there's a grid layout
  const gridElement = screen.getByRole('grid'); // Or use getByTestId if you set it
  expect(gridElement).toBeInTheDocument();
});