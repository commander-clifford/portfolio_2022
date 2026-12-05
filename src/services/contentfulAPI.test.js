jest.mock('contentful', () => ({ createClient: jest.fn(() => ({ getEntries: jest.fn().mockResolvedValue({ items: [] }), getAsset: jest.fn().mockResolvedValue({}) })) }));

const originalEnv = process.env;
beforeEach(() => {
  jest.resetModules();
  process.env = { ...originalEnv };
  delete process.env.REACT_APP_CONTENTFUL_SPACE_ID;
  delete process.env.REACT_APP_CONTENTFUL_DELIVERY_TOKEN;
});
afterEach(() => { process.env = originalEnv; });

test('missing configuration rejects the request without crashing module import', async () => {
  const api = require('./contentfulAPI');
  await expect(api.fetchContentfulEntries('project')).rejects.toThrow('Contentful is not configured');
});

test('uses read-only environment configuration with bounded requests', async () => {
  process.env.REACT_APP_CONTENTFUL_SPACE_ID = 'example-space';
  process.env.REACT_APP_CONTENTFUL_DELIVERY_TOKEN = 'example-delivery-token';
  const { createClient } = require('contentful');
  const api = require('./contentfulAPI');
  await expect(api.fetchContentfulEntries('project')).resolves.toEqual({ items: [] });
  expect(createClient).toHaveBeenCalledWith({ space: 'example-space', accessToken: 'example-delivery-token', timeout: 10000, retryOnError: false });
});
