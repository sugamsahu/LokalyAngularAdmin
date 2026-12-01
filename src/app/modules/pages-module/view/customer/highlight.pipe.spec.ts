import { HighlightPipe } from './highlight.pipe';

describe('HighlightPipe', () => {
  const pipe = new HighlightPipe();

  it('wraps each match in <b class="highlight">, ignoring case', () => {
    expect(pipe.transform('Rohan Mehta', 'meh')).toBe('Rohan <b class="highlight">Meh</b>ta');
    expect(pipe.transform('aXa', 'a')).toBe('<b class="highlight">a</b>X<b class="highlight">a</b>');
  });

  it('highlights inside numbers too', () => {
    expect(pipe.transform(9100000003, '0003')).toBe('910000<b class="highlight">0003</b>');
  });

  it('leaves the text alone when there is no search or no match', () => {
    expect(pipe.transform('Rohan', '')).toBe('Rohan');
    expect(pipe.transform('Rohan', 'xyz')).toBe('Rohan');
    expect(pipe.transform('', 'a')).toBe('');
  });

  it('treats search text literally, so ( + . * do not break it', () => {
    expect(() => pipe.transform('Tea (500g)', '(')).not.toThrow();
    expect(pipe.transform('Tea (500g)', '(500')).toBe('Tea <b class="highlight">(500</b>g)');
    expect(pipe.transform('1+1', '+')).toBe('1<b class="highlight">+</b>1');
    expect(pipe.transform('a.b', '.')).toBe('a<b class="highlight">.</b>b');
  });
});
