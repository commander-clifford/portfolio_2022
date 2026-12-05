import { createClient } from 'contentful';
let client;

const getClient = () => {
  if (client) return client;
  const space = process.env.REACT_APP_CONTENTFUL_SPACE_ID;
  const accessToken = process.env.REACT_APP_CONTENTFUL_DELIVERY_TOKEN;
  if (!space || !accessToken) {
    throw new Error('Contentful is not configured. See the local setup instructions in README.md.');
  }
  client = createClient({ space, accessToken, timeout: 10000, retryOnError: false });
  return client;
};

export async function fetchContentfulEntries(content_type, order_by, limit) {
  const entries = getClient().getEntries({
    content_type: content_type,
    order: order_by,
    limit: limit ? limit : 99,
    include: 3
  });
  return entries;
}

export async function fetchContentfulAsset(id) {
  const asset = getClient().getAsset(id);
  return asset;
}
