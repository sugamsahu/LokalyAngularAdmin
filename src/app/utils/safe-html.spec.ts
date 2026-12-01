import { cleanHtml } from './safe-html';

describe('cleanHtml (DOMPurify 3)', () => {
  it('removes scripts, event handlers and javascript: links', () => {
    const out = cleanHtml('<p onclick="x()">Hi<script>alert(1)</script><img src="a.png" onerror="alert(2)"><a href="javascript:alert(3)">x</a></p>');
    expect(out).not.toContain('<script');
    expect(out).not.toContain('onclick');
    expect(out).not.toContain('onerror');
    expect(out).not.toContain('javascript:');
    expect(out).toContain('Hi');
  });

  it('keeps formatting and makes new-tab links safe', () => {
    const out = cleanHtml('<b style="color:red">Bold</b><a href="https://example.com" target="_blank">Go</a>');
    expect(out).toContain('<b style="color:red">Bold</b>');
    expect(out).toContain('target="_blank"');
    expect(out).toContain('rel="noopener noreferrer"');
  });

  it('treats null as empty', () => {
    expect(cleanHtml(null)).toBe('');
  });
});
