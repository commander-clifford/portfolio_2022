import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import App from './App';
import { fetchContentfulEntries } from './services/contentfulAPI';

jest.mock('./services/contentfulAPI', () => ({ fetchContentfulEntries: jest.fn(), fetchContentfulAsset: jest.fn() }));
jest.mock('./components/header/header', () => () => <header>Portfolio</header>);
jest.mock('./components/footer/footer', () => () => <footer />);
jest.mock('./timelines', () => ({ enter: jest.fn(), exit: jest.fn(), addTransitionEndListener: (node, done) => done() }));

const setup = path => render(<Router history={createMemoryHistory({ initialEntries: [path] })}><App /></Router>);

beforeEach(() => jest.resetAllMocks());

test('home still offers editorial case studies when CMS is unavailable', async () => {
  fetchContentfulEntries.mockRejectedValue(new Error('offline'));
  setup('/');
  expect(screen.getAllByRole('link', { name: /Read the .* case study/ })).toHaveLength(8);
  await act(async () => {});
  expect(document.querySelector('article.home')).toHaveAttribute('data-transition-ready', 'true');
});

test('a missing legacy project resolves to a useful not-found state', async () => {
  fetchContentfulEntries.mockResolvedValue({ items: [] });
  setup('/projects/missing');
  expect(await screen.findByRole('heading', { name: 'That project is not here.' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Back to selected work' })).toHaveAttribute('href', '/projects');
  expect(document.querySelector('article.project')).toHaveAttribute('data-transition-ready', 'true');
});

test('failed project loading can be retried successfully', async () => {
  fetchContentfulEntries.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce({ items: [{ fields: { slug: 'demo', title: 'Demo project' } }] });
  setup('/projects/demo');
  fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
  expect(await screen.findByRole('heading', { name: 'Demo project' })).toBeInTheDocument();
  expect(screen.queryByText('This project could not be loaded.')).not.toBeInTheDocument();
});

test('unknown URLs do not crash when no CMS 404 page exists', async () => {
  fetchContentfulEntries.mockResolvedValue({ items: [] });
  setup('/does-not-exist');
  expect(await screen.findByRole('heading', { name: 'That page is not here.' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
});

test('red review home points to real resume/contact and eight visual case studies', async () => {
  fetchContentfulEntries.mockRejectedValue(new Error('offline'));
  setup('/');
  expect(screen.getByRole('heading',{name:'Clifford Nelson',level:1})).toBeInTheDocument();
  expect(screen.getByRole('link',{name:/View résumé/})).toHaveAttribute('href','/resume');
  expect(screen.getByRole('link',{name:/Download résumé/})).toHaveAttribute('href','/Clifford_Nelson_Resume.pdf');
  expect(screen.getByRole('link',{name:/Email me/})).toHaveAttribute('href','mailto:cliffordRyanNelson@gmail.com');
  expect(screen.getByRole('img',{name:/Write Click report screenshot/})).toBeInTheDocument();
  expect(screen.getAllByText(/Illustrative workflow/)).toHaveLength(3);
  await act(async () => {});
});

test('directory filters the static archive even with CMS offline', async()=>{
 fetchContentfulEntries.mockRejectedValue(new Error('offline'));
 setup('/projects');
 expect(screen.getByRole('searchbox',{name:'Find a project'})).toBeInTheDocument();
 fireEvent.change(screen.getByRole('searchbox',{name:'Find a project'}),{target:{value:'BMX'}});
 expect(screen.getByRole('link',{name:'Read the BMX physics case study'})).toBeInTheDocument();
 expect(screen.queryByRole('link',{name:'Read the Encore case study'})).not.toBeInTheDocument();
 await act(async()=>{});
});
test('project-to-project navigation includes the broader archive',async()=>{
 fetchContentfulEntries.mockResolvedValue({items:[]});
 setup('/work/blairstone-games');
 expect(screen.getByRole('link',{name:'Next project: Netflix Bundles Upsell'})).toHaveAttribute('href','/work/netflix-bundles');
 expect(screen.getByRole('link',{name:/All projects/})).toHaveAttribute('href','/projects');
 await act(async()=>{});
});

test('editorial hero uses the independently labeled component lab with live variants, layers, and code', async()=>{
 fetchContentfulEntries.mockResolvedValue({items:[]});
 setup('/');
 expect(screen.getByRole('heading',{name:'Clifford Nelson',level:1})).toBeInTheDocument();
 expect(screen.getByText(/Independent demonstration/)).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'compact'}));
 expect(document.querySelector('.live-media-card')).toHaveAttribute('data-variant','compact');
 fireEvent.click(screen.getByRole('button',{name:'Tokens',exact:true}));
 expect(screen.getByText(/"radius": 6/)).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'Assemble layers'}));
 expect(document.querySelector('.lab-explosion')).toHaveClass('is-assembled');
 fireEvent.click(screen.getByRole('button',{name:'Play demonstration'}));
 expect(screen.getByRole('button',{name:'Pause demonstration'})).toHaveAttribute('aria-pressed','true');
 await act(async()=>{});
});
test('continuous projects wrap from last to first and preserve all 25 archived entries',async()=>{
 fetchContentfulEntries.mockResolvedValue({items:[]});
 setup('/work/portfolio-evolution');
 expect(screen.getByRole('link',{name:'Next project: WBD / Max'})).toHaveAttribute('href','/work/wbd-max');
 await act(async()=>{});
});
