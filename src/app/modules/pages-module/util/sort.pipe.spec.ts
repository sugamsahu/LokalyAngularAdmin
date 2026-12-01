import { SortPipe } from './sort.pipe';

describe('SortPipe', () => {
  const pipe = new SortPipe();

  it('sorts plain numbers and strings, numbers first', () => {
    expect(pipe.transform([3, 'b', 1, 'a', 2])).toEqual([1, 2, 3, 'a', 'b']);
  });

  it('sorts objects by a numeric key', () => {
    const rows = [{ id: 3 }, { id: 1 }, { id: 2 }];
    expect(pipe.transform(rows, 'asc', 'id').map((r) => r.id)).toEqual([1, 2, 3]);
    expect(pipe.transform(rows, 'desc', 'id').map((r) => r.id)).toEqual([3, 2, 1]);
  });

  it('sorts objects by a text key', () => {
    const rows = [{ name: 'Pear' }, { name: 'Apple' }, { name: 'Mango' }];
    expect(pipe.transform(rows, 'asc', 'name').map((r) => r.name)).toEqual(['Apple', 'Mango', 'Pear']);
  });

  it('keeps rows without the key, after the sorted ones', () => {
    const rows = [{ id: 2 }, { other: true }, { id: 1 }];
    expect(pipe.transform(rows, 'asc', 'id')).toEqual([{ id: 1 }, { id: 2 }, { other: true }]);
  });

  it('accepts the order in any case and ignores unknown orders', () => {
    expect(pipe.transform([2, 1], 'DESC')).toEqual([2, 1]);
    const rows = [2, 1];
    expect(pipe.transform(rows, 'sideways')).toBe(rows);
  });

  it('returns empty input as it is', () => {
    expect(pipe.transform(null as any)).toBeNull();
    expect(pipe.transform([])).toEqual([]);
  });
});
