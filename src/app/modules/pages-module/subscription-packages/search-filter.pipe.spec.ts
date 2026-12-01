import { SearchFilterPipe } from './search-filter.pipe';

describe('SearchFilterPipe', () => {
  const pipe = new SearchFilterPipe();
  const packages = [
    { name: 'Free Trial', price: 0 },
    { name: 'Gold', price: 999 },
    { name: 'Silver', price: 499 },
  ];

  it('keeps rows where any field contains the search text, ignoring case', () => {
    expect(pipe.transform(packages, 'gold')).toEqual([{ name: 'Gold', price: 999 }]);
    expect(pipe.transform(packages, '99')).toEqual([{ name: 'Gold', price: 999 }, { name: 'Silver', price: 499 }]);
  });

  it('returns every row when the search is empty', () => {
    expect(pipe.transform(packages, '')).toBe(packages);
    expect(pipe.transform(packages, undefined)).toBe(packages);
  });

  it('returns null for a missing list', () => {
    expect(pipe.transform(null, 'gold')).toBeNull();
  });
});
