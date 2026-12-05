import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import Nav from './nav';

jest.mock('gsap', () => ({
  gsap: {
    set: () => {},
    timeline: () => {
      const timeline = {};
      ['to', 'play', 'reverse', 'kill'].forEach(method => {
        timeline[method] = () => timeline;
      });
      return timeline;
    },
  },
}));

const resize = width => {
  window.innerWidth = width;
  fireEvent(window, new Event('resize'));
};

const setup = (entries = ['/']) => {
  const history = createMemoryHistory({ initialEntries: entries, initialIndex: entries.length - 1 });
  const result = render(<Router history={history}><Nav /></Router>);
  return { ...result, history, toggle: screen.getByRole('button') };
};

beforeEach(() => {
  window.innerWidth = 375;
  document.body.style.overflow = '';
});

test('uses desktop navigation at the CSS breakpoint of 768px', () => {
  window.innerWidth = 768;
  const { toggle } = setup();
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('tabindex', '0');
  expect(document.body.style.overflow).toBe('');
});

test('keeps an open menu on mobile-only resize and unlocks scrolling on desktop', () => {
  document.body.style.overflow = 'auto';
  const { toggle } = setup();
  fireEvent.click(toggle);
  expect(document.body.style.overflow).toBe('hidden');
  resize(390);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(document.body.style.overflow).toBe('hidden');
  resize(1024);
  expect(document.body.style.overflow).toBe('auto');
  expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('tabindex', '0');
  resize(375);
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(document.getElementById('navItems')).toHaveAttribute('aria-hidden', 'true');
});

test('closes and releases scroll lock on browser Back and Forward', () => {
  const { toggle, history } = setup(['/', '/about']);
  fireEvent.click(toggle);
  act(() => history.goBack());
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(document.body.style.overflow).toBe('');
  fireEvent.click(toggle);
  act(() => history.goForward());
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(document.body.style.overflow).toBe('');
});

test('closes on navigation outside its menu and restores focus before hiding links', () => {
  const { toggle, history } = setup(['/about']);
  fireEvent.click(toggle);
  screen.getByRole('link', { name: 'About' }).focus();
  act(() => history.push('/'));
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveFocus();
});

test('Escape returns focus to the menu button and removes scroll lock', () => {
  const { toggle } = setup();
  fireEvent.click(toggle);
  screen.getByRole('link', { name: 'About' }).focus();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(toggle).toHaveFocus();
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(document.body.style.overflow).toBe('');
});

test('unmounting an open menu restores the original overflow', () => {
  document.body.style.overflow = 'scroll';
  const { toggle, unmount } = setup();
  fireEvent.click(toggle);
  expect(document.body.style.overflow).toBe('hidden');
  unmount();
  expect(document.body.style.overflow).toBe('scroll');
});
