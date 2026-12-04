import { pickCountries } from './country-list';

describe('pickCountries', () => {
  const countries = [
    { id: '1', name: 'One' },
    { id: '10', name: 'Ten' },
    { id: '101', name: 'India' },
  ];

  it('keeps the configured order and matches ids exactly', () => {
    expect(pickCountries(countries, '101,1').map((c) => c.name)).toEqual(['India', 'One']);
    expect(pickCountries(countries, '0').length).toBe(0);
  });

  it('skips ids that are not in the list instead of adding empty entries', () => {
    expect(pickCountries(countries, '101,231,14,229')).toEqual([countries[2]]);
  });

  it('copes with spaces, numbers and missing input', () => {
    expect(pickCountries([{ id: 101 }], ' 101 , ')).toEqual([{ id: 101 }]);
    expect(pickCountries(countries, undefined)).toEqual([]);
    expect(pickCountries(countries, '')).toEqual([]);
    expect(pickCountries(undefined as any, '101')).toEqual([]);
  });
});
