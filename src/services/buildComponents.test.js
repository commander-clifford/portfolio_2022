import { buildComponents } from './buildComponents';

test.each([undefined, null, {}, { fields: {} }, { fields: { sections: [] } }])('handles absent CMS sections without throwing (%p)', data => {
  expect(buildComponents(data)).toEqual([]);
});
