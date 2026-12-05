import React from 'react';
import { render, screen } from '@testing-library/react';
import Resume from './resume';

test('renders current career even without live CMS and links to local PDF', () => {
  render(<Resume />);
  expect(screen.getByRole('heading', { name: 'Professional Experience' })).toBeInTheDocument();
  expect(screen.getByText(/Warner Bros. Discovery.*2021–2026/)).toBeInTheDocument();
  expect(screen.getByText(/Google through Synergis Creative.*2018–2019/)).toBeInTheDocument();
  expect(screen.getByText(/IBM through Experis IT.*2014–2015/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Download resume/ })).toHaveAttribute('href', '/Clifford_Nelson_Resume.pdf');
  expect(screen.getByText(/GPA 4.0/)).toBeInTheDocument();
  expect(screen.queryByText(/Lorem ipsum|2021-PRESENT|Loading resume/)).not.toBeInTheDocument();
});
